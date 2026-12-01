#!/usr/bin/env node
/**
 * 把 magpie-f50.js 写入 UFI-TOOLS 的 custom_head（插件注入位）。
 *
 *   node install-plugin.mjs http://192.168.0.1 你的后台口令 [插件文件名]
 *
 * 说明：UFI-TOOLS 的后端要求 kano-t / kano-sign 两个头，sign 的算法在
 * app/frontEnd/public/script/requests.js 里，这里用 node 的 crypto 复刻。
 * 如果返回「签名错误」，直接改用页面粘贴的方式（见 README）。
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';

const [, , baseArg, passArg, fileArg] = process.argv;
if (!baseArg || !passArg) {
  console.error('用法: node install-plugin.mjs <http://F50-IP> <后台口令> [magpie-f50.js]');
  process.exit(2);
}
const BASE = baseArg.replace(/\/+$/, '');
const PASS = passArg;
const FILE = fileArg || fileURLToPath(new URL('./magpie-f50.js', import.meta.url));
const SECRET = 'minikano_kOyXz0Ciz4V7wR0IeKmJFYFQ20jd';

function sha256hex(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function kanoSign(method, path, t) {
  const data = 'minikano' + method + path + t;
  const mac = crypto.createHmac('md5', SECRET).update(data).digest(); // 16 bytes
  const p1 = crypto.createHash('sha256').update(mac.subarray(0, 8)).digest();
  const p2 = crypto.createHash('sha256').update(mac.subarray(8, 16)).digest();
  return sha256hex(Buffer.concat([p1, p2]));
}

const text = readFileSync(FILE, 'utf8');
if (text.length > 5 * 1024 * 1024) {
  console.error('插件文本超过 5MB，后端会拒绝');
  process.exit(2);
}

async function call(method, path, body) {
  const t = Date.now();
  const headers = {
    'kano-t': String(t),
    'kano-sign': kanoSign(method, path, t),
    authorization: sha256hex(Buffer.from(PASS, 'utf8')),
    referer: BASE + '/',
    origin: BASE
  };
  let payload;
  if (body !== undefined) {
    headers['content-type'] = 'application/json';
    payload = JSON.stringify(body);
  }
  const res = await fetch(BASE + path, { method, headers, body: payload });
  const raw = await res.text();
  return { status: res.status, raw };
}

const before = await call('GET', '/api/get_custom_head');
console.log('读取现有 custom_head: HTTP ' + before.status + '，长度 ' + before.raw.length);

const r = await call('POST', '/api/set_custom_head', { text });
console.log('写入结果: HTTP ' + r.status + ' ' + r.raw.slice(0, 300));

const after = await call('GET', '/api/get_custom_head');
const ok = after.raw.includes('KANO_PLUGIN_START] magpie-f50.js');
console.log(ok ? '✔ 已写入，刷新页面后右下角出现 MAGPIE 悬浮球' : '✘ 没读到插件标记，检查后台口令或手动粘贴');
process.exit(ok ? 0 : 1);
