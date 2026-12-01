<!-- [KANO_PLUGIN_START] magpie-f50.js -->
<style>
#mpgFab{position:fixed;right:14px;bottom:96px;z-index:99998;display:flex;align-items:center;gap:7px;padding:9px 14px;border-radius:999px;background:#111318;color:#fff;font:600 13px/1 -apple-system,"Segoe UI",Roboto,"Noto Sans SC",sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.45);border:1px solid #2a2f3a;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}
#mpgFab .mpg-dot{width:8px;height:8px;border-radius:50%;background:#8b93a7;box-shadow:0 0 0 3px rgba(139,147,167,.18)}
#mpgFab.on .mpg-dot{background:#35d07f;box-shadow:0 0 0 3px rgba(53,208,127,.22)}
#mpgMask{position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;background:rgba(6,8,12,.74);display:none;align-items:flex-end;justify-content:center}
#mpgMask.open{display:flex}
#mpgPanel{position:relative;width:100%;max-width:600px;height:90vh;max-height:90vh;background:#0f1218;color:#dfe4ee;border-radius:16px 16px 0 0;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 -10px 40px rgba(0,0,0,.6);font:14px/1.55 -apple-system,"Segoe UI",Roboto,"Noto Sans SC",sans-serif}
#mpgPanel *{box-sizing:border-box}
#mpgPanel .mpg-head{display:flex;align-items:center;gap:10px;padding:14px 16px 10px;border-bottom:1px solid #1e2430}
#mpgPanel .mpg-title{font-size:16px;font-weight:700;letter-spacing:.3px}
#mpgPanel .mpg-ver{font-size:11px;color:#6d7587;background:#171c26;border:1px solid #232a38;border-radius:6px;padding:1px 6px}
#mpgPanel .mpg-x{margin-left:auto;width:30px;height:30px;border-radius:8px;background:#171c26;border:1px solid #232a38;color:#aab3c5;font-size:16px;line-height:1;cursor:pointer}
#mpgPanel .mpg-tabs{display:flex;gap:6px;padding:10px 12px;overflow-x:auto;border-bottom:1px solid #1e2430;-webkit-overflow-scrolling:touch}
#mpgPanel .mpg-tab{flex:0 0 auto;padding:6px 11px;border-radius:8px;background:#151a23;border:1px solid #232a38;color:#9aa4b8;font-size:12.5px;cursor:pointer;white-space:nowrap}
#mpgPanel .mpg-tab.on{background:#1c2a24;border-color:#2f6b4c;color:#5fe0a0}
#mpgPanel .mpg-body{flex:1;overflow-y:auto;padding:12px 14px 28px;-webkit-overflow-scrolling:touch}
#mpgPanel .mpg-card{background:#151a23;border:1px solid #232a38;border-radius:12px;padding:12px;margin-bottom:11px}
#mpgPanel .mpg-h{font-size:12px;font-weight:700;color:#7f8ba1;letter-spacing:.6px;text-transform:uppercase;margin-bottom:9px}
#mpgPanel .mpg-row{display:flex;align-items:flex-start;gap:10px;padding:5px 0;font-size:13px}
#mpgPanel .mpg-row>span{color:#8892a6;flex:0 0 96px}
#mpgPanel .mpg-row>b{font-weight:600;color:#e6ebf5;word-break:break-all;flex:1;text-align:right}
#mpgPanel .mpg-row>input{flex:1;min-width:0}
#mpgPanel .mpg-badge{display:inline-block;padding:2px 9px;border-radius:999px;font-size:12px;background:#2a2016;color:#f0b46a;border:1px solid #4a3520}
#mpgPanel .mpg-badge.run{background:#12291f;color:#5fe0a0;border-color:#2f6b4c}
#mpgPanel .mpg-badge.err{background:#2b1620;color:#f2778f;border-color:#5c2537}
#mpgPanel .mpg-btn{appearance:none;border:1px solid #2f6b4c;background:#1a3f2d;color:#7ff0b6;border-radius:10px;padding:9px 14px;font-size:13px;font-weight:600;font-family:inherit;cursor:pointer;margin:0 6px 8px 0}
#mpgPanel .mpg-btn:active{transform:translateY(1px)}
#mpgPanel .mpg-btn[disabled]{opacity:.45;pointer-events:none}
#mpgPanel .mpg-btn.ghost{background:#171c26;border-color:#2a3141;color:#aab3c5}
#mpgPanel .mpg-btn.warn{background:#2b1620;border-color:#5c2537;color:#f2778f}
#mpgPanel .mpg-btn.blue{background:#16283f;border-color:#2b4f7a;color:#79b8ff}
#mpgPanel .mpg-actions{display:flex;flex-wrap:wrap;margin:0 0 4px}
#mpgPanel label.mpg-lb{display:block;font-size:12px;color:#8892a6;margin:10px 0 5px}
#mpgPanel input[type=text],#mpgPanel input[type=password],#mpgPanel textarea,#mpgPanel select{width:100%;background:#0d1117;border:1px solid #262e3c;border-radius:9px;color:#e6ebf5;padding:9px 11px;font-size:13.5px;font-family:inherit;outline:none}
#mpgPanel input:focus,#mpgPanel textarea:focus{border-color:#2f6b4c}
#mpgPanel textarea{min-height:76px;resize:vertical}
#mpgPanel .mpg-check{display:flex;align-items:center;gap:9px;padding:7px 0;font-size:13px;color:#c3cad8}
#mpgPanel .mpg-check input{width:17px;height:17px;accent-color:#35d07f}
#mpgPanel .mpg-pre{margin:0;padding:10px;background:#0b0f15;border:1px solid #1e2430;border-radius:9px;color:#a9e3c0;font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;white-space:pre-wrap;word-break:break-all;max-height:46vh;overflow:auto}
#mpgPanel .mpg-pre.dim{color:#8b96aa}
#mpgPanel .mpg-note{font-size:12px;color:#78849a;line-height:1.6;margin:6px 0 0}
#mpgPanel .mpg-prog{margin:10px 0 4px;padding:10px;background:#0b0f15;border:1px solid #1e2430;border-radius:9px}
#mpgPanel .mpg-steps{display:flex;flex-wrap:wrap;align-items:center;gap:4px;font-size:11.5px;color:#6b7688;margin-bottom:8px}
#mpgPanel .mpg-step{padding:2px 7px;border:1px solid #232a37;border-radius:20px;white-space:nowrap}
#mpgPanel .mpg-step.done{color:#6ee7a8;border-color:#1f4d36}
#mpgPanel .mpg-step.cur{color:#0b0f15;background:#6ee7a8;border-color:#6ee7a8;font-weight:600}
#mpgPanel .mpg-step.err{color:#ffd7d7;background:#7a2330;border-color:#7a2330;font-weight:600}
#mpgPanel .mpg-step-sep{color:#39414f;font-size:10px}
#mpgPanel .mpg-bar{height:8px;background:#151b24;border-radius:6px;overflow:hidden;margin:2px 0 7px}
#mpgPanel .mpg-bar i{display:block;height:100%;width:8%;background:linear-gradient(90deg,#3f8cff,#6ee7a8);transition:width .4s ease}
#mpgPanel .mpg-progtext{font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#9fb0c6;word-break:break-all}
#mpgPanel .mpg-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px}
#mpgPanel .mpg-hr{height:1px;background:#1e2430;margin:12px 0}
#mpgPanel .mpg-split{display:flex;gap:8px}
#mpgPanel .mpg-split>*{flex:1;min-width:0}
#mpgToast{position:fixed;left:50%;top:22px;transform:translateX(-50%);z-index:100001;max-width:82vw;padding:10px 15px;border-radius:10px;background:#1b2330;color:#e6ebf5;border:1px solid #2f3a4d;font:13px/1.45 -apple-system,"Segoe UI",Roboto,"Noto Sans SC",sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.55);display:none;white-space:pre-wrap}
#mpgToast.show{display:block}
#mpgToast.err{border-color:#5c2537;color:#ffb3c1}
#mpgToast.ok{border-color:#2f6b4c;color:#9df5c4}
#mpgBusy{position:absolute;left:0;right:0;top:0;bottom:0;z-index:5;background:rgba(10,13,18,.72);display:none;align-items:center;justify-content:center;flex-direction:column;gap:12px}
#mpgBusy.show{display:flex}
#mpgBusy .mpg-spin{width:26px;height:26px;border:3px solid #2a3141;border-top-color:#35d07f;border-radius:50%;animation:mpgspin .8s linear infinite}
@keyframes mpgspin{to{transform:rotate(360deg)}}
#mpgBusy .mpg-bt{font-size:13px;color:#c3cad8}
#mpgAsk{position:fixed;left:0;right:0;top:0;bottom:0;z-index:100000;background:rgba(6,8,12,.74);display:flex;align-items:center;justify-content:center;padding:26px}
#mpgAsk .mpg-ask-box{width:100%;max-width:380px;background:#151a23;border:1px solid #2a3141;border-radius:14px;padding:16px;box-shadow:0 12px 40px rgba(0,0,0,.6);font:14px/1.55 -apple-system,"Segoe UI",Roboto,"Noto Sans SC",sans-serif;color:#dfe4ee}
#mpgAsk .mpg-ask-msg{white-space:pre-wrap;margin-bottom:14px;font-size:13.5px}
#mpgAsk .mpg-btn{appearance:none;border:1px solid #2f6b4c;background:#1a3f2d;color:#7ff0b6;border-radius:10px;padding:9px 14px;font-size:13px;font-weight:600;font-family:inherit;cursor:pointer;margin:0 8px 0 0}
#mpgAsk .mpg-btn.ghost{background:#171c26;border-color:#2a3141;color:#aab3c5}
#mpgAsk .mpg-btn.warn{background:#2b1620;border-color:#5c2537;color:#f2778f}
</style>
<script>
(function () {
  'use strict';
  if (window.__MPG_F50__) return;
  window.__MPG_F50__ = true;

  var VERSION = '1.6.2';
  var DIR = '/data/data/com.minikano.f50_sms/files/magpie';
  var BIN = DIR + '/magpie';
  var PIDF = DIR + '/magpie.pid';
  var LOG = DIR + '/magpie.log';
  var ENVF = DIR + '/env.sh';
  var RUN = DIR + '/run.sh';
  var BOOT = '/sdcard/ufi_tools_boot.sh';
  var SCHED = '/sdcard/ufi_tools_schedule.sh';
  var UPLOADS = '/data/data/com.minikano.f50_sms/files/uploads';
  var DEFAULT_SRC = '/sdcard/Download/magpie-cli-android-arm64';
  var DEFAULT_TAG = 'v0.1.3581';
  var ASSET_NAME = 'magpie-cli-android-arm64';
  /* 国内加速：空串=直连官方，其余为 GitHub 反代前缀。下载前会先测速再择优，这里只是候选池 */
  /* 加速器地址由用户自填（部署页编辑框）。默认 https://ghfast.top/；留空=直连 github.com。
     支持多个（换行/逗号/空格分隔），逐一测速、分段并发下载，互相兜底。 */
  var DEFAULT_MIRROR = 'https://ghfast.top/';
  var MIRROR_LSKEY = 'mpg_mirror_v1';
  function currentMirrorRaw() {
    var v = null;
    try { v = localStorage.getItem(MIRROR_LSKEY); } catch (e) {}
    return (v === null || v === undefined || v === '') ? DEFAULT_MIRROR : v;
  }
  function saveMirror(v) { try { localStorage.setItem(MIRROR_LSKEY, v == null ? '' : String(v)); } catch (e) {} }
  function currentMirrors() {
    var raw = currentMirrorRaw();
    var arr = String(raw).split(/[\s,;]+/).map(function (x) { return x.trim(); }).filter(Boolean);
    var out = [], seen = {};
    arr.forEach(function (x) {
      if (!/^https?:\/\//i.test(x)) x = 'https://' + x.replace(/^\/+/, '');
      if (x.slice(-1) !== '/') x += '/';
      if (!seen[x]) { seen[x] = 1; out.push(x); }
    });
    return out.length ? out : [''];
  }
  function mirrorFromUi() {
    var el = document.getElementById('mpgMirror');
    if (el) saveMirror(el.value);
    return currentMirrors();
  }
  /* 并发连接数：0/空 = 自动（按文件大小与镜像数决定） */
  var SEG_LSKEY = 'mpg_nseg_v1';
  function maxSegFromUi() {
    var el = document.getElementById('mpgSeg');
    if (el) { try { localStorage.setItem(SEG_LSKEY, String(el.value || '')); } catch (e) {} }
    var raw = el ? (el.value || '') : '';
    if (!raw) { try { raw = localStorage.getItem(SEG_LSKEY) || ''; } catch (e) {} }
    var n = parseInt(raw, 10);
    if (!n || n < 1) return 0;           // 0 = 自动
    if (n > 10) n = 10;
    return n;
  }
  /* 从设备读回配置填进输入框（换浏览器也能拿回上次的加速器） */
  async function loadMirrorCfg() {
    try {
      var p = await rootSh(mirrorCfgReadScript(), 15000);
      if (!p.ok) return false;
      var kv = parseKv(p.out || '');
      if (kv.CFG_EXISTS !== '1') return false;
      if (kv.MIRRORS_RAW != null) {
        var em = $('#mpgMirror');
        if (em) em.value = kv.MIRRORS_RAW;
        saveMirror(kv.MIRRORS_RAW);
      }
      if (kv.NSEG_RAW != null) {
        var es = $('#mpgSeg');
        if (es) es.value = kv.NSEG_RAW;
        try { localStorage.setItem(SEG_LSKEY, kv.NSEG_RAW); } catch (e) {}
      }
      S.cfgPath = kv.CFG_PATH || '';
      return true;
    } catch (e) { return false; }
  }

  /* 把当前输入框写回设备（quiet=true 时不弹提示） */
  async function saveMirrorCfg(quiet) {
    var em = $('#mpgMirror'), es = $('#mpgSeg');
    var m = em ? em.value : currentMirrorRaw();
    var n = es ? es.value : '';
    saveMirror(m);
    try { localStorage.setItem(SEG_LSKEY, String(n || '')); } catch (e) {}
    try {
      var p = await rootSh(mirrorCfgSaveScript(m, n), 15000);
      var kv = parseKv(p.ok ? (p.out || '') : '');
      if (kv.SAVED === '1') {
        S.cfgPath = kv.CFG_PATH || '';
        if (!quiet) toast('已保存到设备：' + (kv.CFG_PATH || ''), 'ok');
        return true;
      }
      if (!quiet) toast('保存到设备失败（存储只读？），本次仍按输入框生效', 'err');
      return false;
    } catch (e) {
      if (!quiet) toast('保存到设备失败，本次仍按输入框生效', 'err');
      return false;
    }
  }

  /* 加速器/并发配置的持久化：存设备文件，换浏览器/换手机都还在 */
  var CFG_PRIMARY = '/storage/emulated/0/magpie-mirror.conf';
  var CFG_FALLBACK = DIR + '/magpie-mirror.conf';
  function cfgPaths() { return [CFG_PRIMARY, CFG_FALLBACK]; }

  function assetUrl(tag) {
    return 'https://github.com/yetone/magpie/releases/download/' + (tag || DEFAULT_TAG) + '/' + ASSET_NAME;
  }
  var DEFAULT_ADDR = '0.0.0.0:3425';
  var DEFAULT_WEB_ADDR = '0.0.0.0:3040';

  var S = {
    tab: 'status',
    busy: false,
    timer: null,
    logTimer: null,
    state: null,
    envLoaded: null,
    latest: '', curVer: '', hasUpdate: false, updChecked: 0,
    updLoading: false, updTried: false, inlineBusy: false,
    dlActive: false, dlWatch: false
  };

  /* ------------------------------------------------------------------ *
   * 基础工具
   * ------------------------------------------------------------------ */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function sq(s) { return "'" + String(s).replace(/'/g, "'\\''") + "'"; }
  function newWebKey() {
    var hex = '0123456789abcdef', out = '', buf = new Uint8Array(32), i;
    try { crypto.getRandomValues(buf); }
    catch (e) { for (i = 0; i < 32; i++) buf[i] = Math.floor(Math.random() * 256); }
    for (i = 0; i < 32; i++) out += hex[buf[i] & 15];
    return out;
  }

  function stripAnsi(s) { return String(s == null ? '' : s).replace(/\x1b\[[0-9;]*[A-Za-z]/g, ''); }
  function b64utf8(str) {
    var bytes = new TextEncoder().encode(str), bin = '', i;
    for (i = 0; i < bytes.length; i += 0x8000) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    }
    return btoa(bin);
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  var toastTimer = null;
  function toast(msg, kind) {
    var el = document.getElementById('mpgToast');
    if (!el) return;
    el.textContent = String(msg);
    el.className = 'show' + (kind ? ' ' + kind : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.className = ''; }, kind === 'err' ? 5200 : 2600);
  }

  /* 自绘确认框：不依赖 WebView 的 confirm()（部分定制 WebView 直接返回 false） */
  function ask(msg) {
    return new Promise(function (resolve) {
      var d = document.createElement('div');
      d.id = 'mpgAsk';
      d.innerHTML =
        '<div class="mpg-ask-box">' +
          '<div class="mpg-ask-msg"></div>' +
          '<div>' +
            '<button class="mpg-btn warn" data-yes>确定</button>' +
            '<button class="mpg-btn ghost" data-no>取消</button>' +
          '</div>' +
        '</div>';
      d.querySelector('.mpg-ask-msg').textContent = msg;
      d.addEventListener('click', function (e) {
        if (e.target.hasAttribute('data-yes')) { d.parentNode && d.parentNode.removeChild(d); resolve(true); }
        else if (e.target.hasAttribute('data-no') || e.target === d) { d.parentNode && d.parentNode.removeChild(d); resolve(false); }
      });
      document.body.appendChild(d);
    });
  }

  function setBusy(on, label) {
    S.busy = !!on;
    var el = document.getElementById('mpgBusy');
    if (!el) return;
    if (on) {
      el.querySelector('.mpg-bt').textContent = label || '处理中…';
      el.classList.add('show');
    } else {
      el.classList.remove('show');
    }
  }

  async function task(label, fn) {
    if (S.busy) return;
    setBusy(true, label);
    try { await fn(); }
    catch (e) { toast('出错: ' + (e && e.message ? e.message : e), 'err'); }
    finally { setBusy(false); }
  }

  /* 不盖全屏遮罩的按钮内任务：只置灰按钮，进度写页面内 #mpgOut，用户全程可见 */
  async function inlineTask(btn, busyText, fn) {
    if (S.busy || S.inlineBusy) { toast('正在处理中，请稍候…', 'err'); return; }
    S.inlineBusy = true;
    var old = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = busyText || '处理中…'; }
    try { await fn(); }
    catch (e) { toast('出错: ' + (e && e.message ? e.message : e), 'err'); }
    finally {
      S.inlineBusy = false;
      if (btn) { btn.disabled = false; btn.textContent = old; }
    }
  }

  /* ------------------------------------------------------------------ *
   * 与 ufi-tools 后端交互
   * ------------------------------------------------------------------ */
  function token() {
    try {
      if (typeof KANO_TOKEN === 'string' && KANO_TOKEN) return KANO_TOKEN;
      return localStorage.getItem('kano_sms_token') || '';
    } catch (e) { return ''; }
  }

  async function api(path, body, timeout) {
    timeout = timeout || 95000;
    var ctrl = new AbortController();
    var to = setTimeout(function () { ctrl.abort(); }, Math.max(2000, timeout));
    try {
      var res = await fetch('/api' + path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'authorization': token() },
        body: JSON.stringify(body || {}),
        signal: ctrl.signal
      });
      var txt = await res.text();
      try { return JSON.parse(txt); } catch (e) { return { error: txt || ('HTTP ' + res.status) }; }
    } catch (e) {
      return { error: e && e.name === 'AbortError' ? '请求超时' : ('网络错误: ' + (e && e.message)) };
    } finally {
      clearTimeout(to);
    }
  }

  /* 用 root shell 执行一段脚本；脚本以 base64 投递，避免任何引号/换行问题 */
  async function rootSh(script, timeout) {
    timeout = timeout || 90000;
    var path = '/data/local/tmp/.mpg_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7) + '.sh';
    var payload = '#!/system/bin/sh\nexec 2>&1\nset +e\n' + script + '\necho "__MPG_RC=$?"\n';
    var cmd = "printf '%s' '" + b64utf8(payload) + "' | base64 -d > " + path + " && /system/bin/sh " + path + " 2>&1; rm -f " + path;

    var r = await api('/root_shell', { command: cmd, timeout: timeout }, timeout + 8000);
    if (r && r.error) {
      var msg = String(r.error);
      if (msg.indexOf('sock') >= 0 || msg.indexOf('高级功能') >= 0) {
        msg = '高级功能（root）未开启或未就绪。请在 UFI-TOOLS → 高级功能 中开启后再试。\n原始信息: ' + msg;
      }
      return { ok: false, rc: null, out: stripAnsi(msg), err: stripAnsi(msg) };
    }
    var raw = stripAnsi(r && r.result != null ? r.result : '');
    var m = raw.match(/__MPG_RC=(-?\d+)\s*$/);
    var rc = m ? parseInt(m[1], 10) : null;
    var out = raw.replace(/__MPG_RC=-?\d+\s*$/, '').replace(/\s+$/, '');
    return { ok: rc === 0, rc: rc, out: out, err: rc === 0 ? '' : out };
  }

  async function mustSh(script, timeout, label) {
    var r = await rootSh(script, timeout);
    if (!r.ok) {
      throw new Error((label ? label + ' 失败' : '命令失败') + (r.rc != null ? '（rc=' + r.rc + '）' : '') + '\n' + (r.out || ''));
    }
    return r.out;
  }

  /* ------------------------------------------------------------------ *
   * 文件上传（带签名 + 进度）
   * ------------------------------------------------------------------ */
  function signHeaders() {
    var t = Date.now();
    var h = { 'kano-t': String(t) };
    try {
      var secret = 'minikano_kOyXz0Ciz4V7wR0IeKmJFYFQ20jd';
      var data = 'minikano' + 'POST' + '/api/upload_img' + t;
      var hmac = CryptoJS.HmacMD5(data, secret);
      var bytes = CryptoJS.enc.Hex.parse(hmac.toString());
      var mid = Math.floor(bytes.sigBytes / 2);
      var p1 = CryptoJS.lib.WordArray.create(bytes.words.slice(0, mid / 4), mid);
      var p2 = CryptoJS.lib.WordArray.create(bytes.words.slice(mid / 4), mid);
      var sha1 = CryptoJS.SHA256(p1), sha2 = CryptoJS.SHA256(p2);
      h['kano-sign'] = CryptoJS.SHA256(sha1.concat(sha2)).toString(CryptoJS.enc.Hex);
    } catch (e) { /* CryptoJS 缺失时退回 fetch（包装过的） */ }
    var tk = token();
    if (tk) h.authorization = tk;
    return h;
  }

  /* ------------------------------------------------------------------ *
   * 设备侧脚本
   * ------------------------------------------------------------------ */
  /* noMkdir: 只读脚本（状态/诊断/读配置）不要建目录，否则卸载后刷新面板又会把 $DIR 建回来 */
  function head(noMkdir) {
    return [
      'DIR=' + sq(DIR),
      'BIN=' + sq(BIN),
      'PIDF=' + sq(PIDF),
      'LOG=' + sq(LOG),
      'ENVF=' + sq(ENVF),
      'RUN=' + sq(RUN),
      'UPLOADS=' + sq(UPLOADS),
      noMkdir ? 'true' : 'mkdir -p "$DIR" "$DIR/home" "$DIR/tmp"',
      'IP=$(command -v ip 2>/dev/null || echo /system/bin/ip)',
      'mpg() {',
      '  cd "$DIR" || return 1',
      '  if [ -f "$ENVF" ]; then . "$ENVF"; fi',
      '  HOME="$DIR/home" XDG_CONFIG_HOME="$DIR/home/.config" XDG_STATE_HOME="$DIR/home/.local/state" XDG_DATA_HOME="$DIR/home/.local/share" XDG_CACHE_HOME="$DIR/home/.cache" TMPDIR="$DIR/tmp" NO_COLOR=1 "$BIN" "$@"',
      '}'
    ].join('\n');
  }

  function statusScript() {
    return head(true) + '\n' + [
      'P=""',
      'if [ -f "$PIDF" ]; then P=$(cat "$PIDF" 2>/dev/null); fi',
      'if [ -n "$P" ] && kill -0 "$P" 2>/dev/null; then',
      '  echo "STATE=RUNNING"',
      '  echo "PID=$P"',
      '  echo "RSS=$(awk \'/VmRSS/{print $2}\' /proc/$P/status 2>/dev/null)"',
      'else',
      '  echo "STATE=STOPPED"',
      'fi',
      'if [ -x "$BIN" ]; then',
      '  echo "BINSZ=$(stat -c %s "$BIN" 2>/dev/null)"',
      '  echo "BINMT=$(date -r "$BIN" "+%Y-%m-%d %H:%M" 2>/dev/null)"',
      '  VF="$DIR/.ver"',
      '  if [ ! -f "$VF" ] || [ "$BIN" -nt "$VF" ]; then',
      '    V=$(grep -ao "mod.github.com/yetone/magpie.v[0-9][0-9.]*" "$BIN" 2>/dev/null | head -1 | sed "s/.*magpie.v/v/")',
      '    echo "${V:-unknown}" > "$VF" 2>/dev/null',
      '  fi',
      '  echo "VER=$(cat "$VF" 2>/dev/null || echo unknown)"',
      'else',
      '  echo "BINSZ=0"',
      'fi',
      'PORT=3425',
      'if [ -f "$ENVF" ]; then PORT=$(. "$ENVF" 2>/dev/null; echo "${MAGPIE_ADDR##*:}"); fi',
      'case "$PORT" in ""|*[!0-9]*) PORT=3425 ;; esac',
      'echo "PORT=$PORT"',
      'L=0',
      'H=$(printf "%04X" "$PORT" 2>/dev/null)',
      'if command -v netstat >/dev/null 2>&1; then L=$(netstat -ltn 2>/dev/null | grep -cE ":$PORT([^0-9]|$)"); fi',
      'if [ -z "$L" ] || [ "$L" = "0" ]; then',
      '  if [ -n "$H" ]; then L=$(grep -ciE ":$H[[:space:]]" /proc/net/tcp 2>/dev/null); fi',
      'fi',
      'echo "LISTEN=${L:-0}"',
      'LANIP=""',
      'for i in br0 ap0 wlan0 eth0; do',
      '  A=$($IP -4 -o addr show "$i" 2>/dev/null | awk \'{print $4}\' | cut -d/ -f1 | head -1)',
      '  if [ -n "$A" ]; then LANIP="$A"; break; fi',
      'done',
      'if [ -z "$LANIP" ]; then',
      '  LANIP=$($IP -4 -o addr 2>/dev/null | awk \'{print $2 " " $4}\' | grep -vE "^(lo|rmnet|ccmni|wwan|p2p|dummy|tun|ip6tnl)" | awk \'{print $2}\' | cut -d/ -f1 | grep -E "^(192[.]168|10[.]|172[.](1[6-9]|2[0-9]|3[01]))[.]" | head -1)',
      'fi',
      'WANIP=$($IP route get 1.1.1.1 2>/dev/null | awk \'{for(i=1;i<=NF;i++) if($i=="src"){print $(i+1); exit}}\' | head -1)',
      'echo "LANIP=$LANIP"',
      'echo "WANIP=$WANIP"',
      'echo "IP=${LANIP:-$WANIP}"',
      'LC=$(awk -v h=":$H" \'NR>1 && $2 ~ h"$" {split($2,a,":"); print a[1]; exit}\' /proc/net/tcp 2>/dev/null)',
      'case "$LC" in',
      '  00000000) BIND="0.0.0.0" ;;',
      '  0100007F) BIND="127.0.0.1" ;;',
      '  "") BIND="none" ;;',
      '  *) BIND="$LC" ;;',
      'esac',
      'echo "BIND=$BIND"',
      'WEBPORT=""',
      'if [ -f "$ENVF" ]; then W=$(. "$ENVF" 2>/dev/null; echo "$MAGPIE_WEB_ADDR"); case "$W" in *:*) WEBPORT="${W##*:}" ;; esac; fi',
      'case "$WEBPORT" in ""|*[!0-9]*) WEBPORT="" ;; esac',
      'echo "WEBPORT=$WEBPORT"',
      'WEBKEY=""',
      'if [ -f "$ENVF" ]; then WEBKEY=$(. "$ENVF" 2>/dev/null; echo "$MAGPIE_WEB_KEY"); fi',
      'echo "WEBKEY=$WEBKEY"',
      'WEBKEYLOG=""',
      'if [ -f "$LOG" ]; then WEBKEYLOG=$(tail -n 300 "$LOG" 2>/dev/null | grep -oE "k=[0-9a-fA-F]{16,}" | tail -1 | cut -c3-); fi',
      'echo "WEBKEYLOG=$WEBKEYLOG"',
      'WL=0',
      'if [ -n "$WEBPORT" ]; then',
      '  WH=$(printf "%04X" "$WEBPORT" 2>/dev/null)',
      '  if command -v netstat >/dev/null 2>&1; then WL=$(netstat -ltn 2>/dev/null | grep -cE ":$WEBPORT([^0-9]|$)"); fi',
      '  if [ -z "$WL" ] || [ "$WL" = "0" ]; then if [ -n "$WH" ]; then WL=$(grep -ciE ":$WH[[:space:]]" /proc/net/tcp 2>/dev/null); fi; fi',
      'fi',
      'echo "WEBLISTEN=${WL:-0}"',
      'echo "LOGSZ=$(stat -c %s "$LOG" 2>/dev/null || echo 0)"'
    ].join('\n');
  }

  /* ---------------- 更新系统：最新版解析 / 镜像下载 ---------------- */

  /* 逐位比较 vX.Y.Z；a 比 b 新返回正数 */
  function cmpVer(a, b) {
    function n(v) {
      return String(v || '').replace(/^v/i, '').split('.').map(function (x) { return parseInt(x, 10) || 0; });
    }
    var A = n(a), B = n(b), len = Math.max(A.length, B.length), i, x, y;
    for (i = 0; i < len; i++) { x = A[i] || 0; y = B[i] || 0; if (x !== y) return x - y; }
    return 0;
  }

  /* 设备端解析最新 release tag：直连 Location → jsDelivr resolved（国内主力）→ api.github.com 兜底 */
  function latestTagLines() {
    return [
      'TAG=""',
      'CUU=' + sq(CURL_ABS),
      'if [ ! -x "$CUU" ]; then CUU=$(command -v curl 2>/dev/null); fi',
      'if [ -z "$CUU" ]; then CUU=curl; fi',
      'if [ -n "$CUU" ]; then',
      '  L=$("$CUU" -sSI -m 6 "https://github.com/yetone/magpie/releases/latest" 2>/dev/null | tr -d "\\r" | grep -i "^location:" | head -1)',
      '  T=$(printf "%s" "$L" | grep -o "/tag/v[0-9][0-9.]*" | head -1 | sed "s#/tag/##")',
      '  if [ -n "$T" ]; then TAG="$T"; fi',
      'fi',
      'if [ -z "$TAG" ] && [ -n "$CUU" ]; then',
      '  J=$("$CUU" -sS -m 10 "https://data.jsdelivr.com/v1/packages/gh/yetone/magpie/resolved" 2>/dev/null)',
      "  T=$(printf '%s' \"$J\" | grep '\"version\"' | head -1 | sed 's/.*\"version\": *\"//; s/[^0-9.].*//')",
      '  case "$T" in [0-9]*.[0-9]*.[0-9]*) TAG="v$T" ;; esac',
      'fi',
      'if [ -z "$TAG" ] && [ -n "$CUU" ]; then',
      '  for U in "https://api.github.com/repos/yetone/magpie/releases/latest"; do',
      '    J=$("$CUU" -sS -m 8 "$U" 2>/dev/null)',
      "    T=$(printf '%s' \"$J\" | grep -o '\"tag_name\": *\"[^\"]*\"' | head -1 | cut -d'\"' -f4)",
      '    if [ -n "$T" ]; then TAG="$T"; break; fi',
      '  done',
      'fi',
      'LATEST=${TAG:-unknown}',
      'echo "LATEST=$LATEST"'
    ];
  }

  function latestScript() {
    return head(true) + '\n' + latestTagLines().join('\n');
  }

  function checkUpdateScript() {
    return head(true) + '\n' + latestTagLines().join('\n') + '\n' + [
      'CUR=$(cat "$DIR/.ver" 2>/dev/null)',
      'if [ ! -x "$BIN" ]; then CUR=""; fi',
      'echo "CUR=${CUR:-}"'
    ].join('\n');
  }

  /* ================= 更新系统：设备端下载编排器 =================
     解决三件事：
     1) 编排搬到设备端：一个 dl.sh 完成 选线路→断点续传下载→校验落位→写状态。
        页面只是读状态文件；关页面 / 刷新浏览器都不影响下载，回到页面自动接着看。
     2) 断点续传：curl -C - ，换线路不丢已下载的字节；只有目标版本变了才清空重下。
     3) 状态文件 dl.state 给出 STEP/GOT/TOTAL/MIRROR，UI 可算百分比、速度、剩余时间。 */

  /* 设备端 curl：ufi-tools 自带 /data/data/com.minikano.f50_sms/files/curl。
     注意 socat 的 root shell 的 PATH 未必含 files 目录（ttyd 已在跑时 export PATH 会被跳过），
     所以必须优先用绝对路径，否则 command -v curl 可能失败、退到 android 上并不存在的 wget。 */
  var CURL_ABS = '/data/data/com.minikano.f50_sms/files/curl';

  /* ---------- 设备端下载编排器（测速择优 + 分段并发 + 断点续传） ---------- */
  function buildOrchScript(urls, maxSeg) {
    var L = [
      '#!/system/bin/sh',
      'DIR=' + sq(DIR),
      "DL=\"$DIR/magpie.dl\"",
      "WHOLE=\"$DIR/dl.whole\"",
      "PARTS=\"$DIR/dl.parts\"",
      "STATE=\"$DIR/dl.state\"",
      "LOG=\"$DIR/dl.log\"",
      "BIN=\"$DIR/magpie\"",
      'N=' + String(urls.length),
      'MAXSEG=' + String(maxSeg | 0),
      'URLS=' + sq(urls.join('\n')),
      'SIG=' + sq(urls[0] || ''),
      "",
      "st() { { for a in \"$@\"; do printf '%s\\n' \"$a\"; done; } > \"$STATE.tmp\" 2>/dev/null && mv -f \"$STATE.tmp\" \"$STATE\" 2>/dev/null; }",
      "partsz() { sz=$(stat -c %s \"$PARTS/part_$1\" 2>/dev/null || echo 0); case \"$sz\" in ''|*[!0-9]*) sz=0;; esac; echo \"$sz\"; }",
      "sumgot() { t=0; if [ -d \"$PARTS\" ]; then for f in \"$PARTS\"/part_*; do [ -f \"$f\" ] || continue; s=$(stat -c %s \"$f\" 2>/dev/null || echo 0); case \"$s\" in ''|*[!0-9]*) s=0;; esac; t=$((t+s)); done; fi; if [ -f \"$DL\" ]; then s=$(stat -c %s \"$DL\" 2>/dev/null || echo 0); case \"$s\" in ''|*[!0-9]*) s=0;; esac; t=$((t+s)); fi; echo \"$t\"; }",
      "clean_data() { rm -rf \"$PARTS\"; rm -f \"$DL\" \"$WHOLE\" \"$DIR/dl.sig\" \"$DIR\"/dl.hdr.* \"$DIR/dl.best\" \"$DIR/dl.fast\" \"$DIR/dl.rc\"; }",
      "",
      "CURL=\"\"",
      "for c in '/data/data/com.minikano.f50_sms/files/curl' \"$(command -v curl 2>/dev/null)\"; do",
      "  [ -n \"$c\" ] && [ -x \"$c\" ] && CURL=\"$c\" && break",
      "done",
      ": > \"$LOG\"",
      "if [ -z \"$CURL\" ]; then",
      "  st \"STEP=error\" \"GOT=0\" \"TOTAL=0\" \"NSEG=0\" \"NDONE=0\" \"N=$N\" \"MSG=\u8bbe\u5907\u4e0a\u6ca1\u6709\u53ef\u7528\u7684 curl\" \"RC=127\"",
      "  clean_data",
      "  exit 3",
      "fi",
      "",
      "OLD=$(cat \"$DIR/dl.sig\" 2>/dev/null)",
      "if [ \"$OLD\" != \"$SIG\" ]; then clean_data; echo \"$SIG\" > \"$DIR/dl.sig\"; fi",
      "rm -f \"$DIR\"/dl.hdr.*",
      "mkdir -p \"$PARTS\"",
      "",
      "# (1) \u6d4b\u901f\u9009\u8def\uff08\u540c\u65f6\u6293 Content-Range \u62ff\u603b\u5927\u5c0f\uff09",
      "st \"STEP=probe\" \"GOT=0\" \"TOTAL=0\" \"NSEG=0\" \"NDONE=0\" \"N=$N\" \"IDX=0\" \"MIRROR=\" \"MSG=\u5f00\u59cb\u6d4b\u901f\" \"RC=-\"",
      ": > \"$DIR/dl.best\"",
      "i=0",
      "for u in $URLS; do",
      "  i=$((i+1))",
      "  M=$(printf '%s' \"$u\" | sed 's#^https*://##; s#/.*##')",
      "  st \"STEP=probe\" \"GOT=0\" \"TOTAL=0\" \"NSEG=0\" \"NDONE=0\" \"N=$N\" \"IDX=$i\" \"MIRROR=$M\" \"MSG=\u6d4b\u901f $i/$N:$M\" \"RC=-\"",
      "  res=$(\"$CURL\" -s -o /dev/null -D \"$DIR/dl.hdr.$i\" -m 15 -r 0-524287 -w '%{http_code} %{speed_download}' \"$u\" 2>/dev/null)",
      "  code=$(printf '%s' \"$res\" | cut -d' ' -f1)",
      "  sp=$(printf '%s' \"$res\" | cut -d' ' -f2 | cut -d. -f1)",
      "  case \"$sp\" in ''|*[!0-9]*) sp=0;; esac",
      "  case \"$code\" in ''|*[!0-9]*) code=0;; esac",
      "  echo \"$sp $code $u\" >> \"$DIR/dl.best\"",
      "done",
      "",
      "# \u603b\u5927\u5c0f\uff1a\u4f18\u5148\u7528\u6d4b\u901f\u54cd\u5e94\u5934 Content-Range\uff0c\u5176\u6b21 HEAD \u7684 content-length",
      "TOTAL=0",
      "j=1",
      "while [ \"$j\" -le \"$N\" ]; do",
      "  H=\"$DIR/dl.hdr.$j\"",
      "  if [ -f \"$H\" ]; then",
      "    T=$(tr -d '\\r' < \"$H\" | awk 'tolower($1)==\"content-range:\"{n=$0; sub(/.*\\//,\"\",n); print n; exit}' | tr -cd '0-9')",
      "    case \"$T\" in ''|*[!0-9]*) T=0;; esac",
      "    if [ \"$T\" -gt 1000000 ] 2>/dev/null; then TOTAL=$T; break; fi",
      "  fi",
      "  j=$((j+1))",
      "done",
      "if [ \"$TOTAL\" = \"0\" ]; then",
      "  while read sp code u; do",
      "    T=$(\"$CURL\" -sIL -m 15 \"$u\" 2>/dev/null | tr -d '\\r' | grep -i '^content-length:' | tail -1 | tr -cd '0-9')",
      "    case \"$T\" in ''|*[!0-9]*) T=0;; esac",
      "    if [ \"$T\" -gt 1000000 ] 2>/dev/null; then TOTAL=$T; break; fi",
      "  done < \"$DIR/dl.best\"",
      "fi",
      "",
      "# \u9009\u6700\u5feb\u7684\u3001\u4e14\u652f\u6301 Range(206) \u7684\u82e5\u5e72\u6761",
      ": > \"$DIR/dl.fast\"",
      "pick=0",
      "while [ \"$pick\" -lt 4 ]; do",
      "  bestsp=-1",
      "  bestu=\"\"",
      "  while read sp code u; do",
      "    [ \"$code\" = \"206\" ] || continue",
      "    grep -qxF \"$u\" \"$DIR/dl.fast\" 2>/dev/null && continue",
      "    if [ \"$sp\" -gt \"$bestsp\" ] 2>/dev/null; then bestsp=$sp; bestu=\"$u\"; fi",
      "  done < \"$DIR/dl.best\"",
      "  [ -z \"$bestu\" ] && break",
      "  echo \"$bestu\" >> \"$DIR/dl.fast\"",
      "  pick=$((pick+1))",
      "done",
      "K=$(grep -c . \"$DIR/dl.fast\" 2>/dev/null)",
      "case \"$K\" in ''|*[!0-9]*) K=0;; esac",
      "",
      "# \u5355\u8fde\u63a5\u56de\u9000\uff08\u542b 200 \u6574\u5305/\u4e0d\u652f\u6301 Range/\u5927\u5c0f\u672a\u77e5\uff09",
      "single_dl() {",
      "  DONE=0; i=0; R=1; M=\"\"; SZ=0",
      "  for u in $URLS; do",
      "    i=$((i+1))",
      "    M=$(printf '%s' \"$u\" | sed 's#^https*://##; s#/.*##')",
      "    st \"STEP=download\" \"GOT=$(stat -c %s \"$DL\" 2>/dev/null || echo 0)\" \"TOTAL=$TOTAL\" \"NSEG=1\" \"NDONE=0\" \"N=$N\" \"IDX=$i\" \"MIRROR=$M\" \"MSG=\u7ebf\u8def $i/$N:$M\" \"RC=-\"",
      "    \"$CURL\" -fL -C - --tcp-nodelay --retry 5 --retry-all-errors --retry-connrefused --retry-delay 2 --connect-timeout 20 --speed-limit 8192 --speed-time 20 -o \"$DL\" \"$u\" >> \"$LOG\" 2>&1",
      "    R=$?",
      "    if [ \"$R\" = \"33\" ]; then",
      "      rm -f \"$DL\"",
      "      \"$CURL\" -fL --tcp-nodelay --retry 5 --retry-all-errors --retry-connrefused --retry-delay 2 --connect-timeout 20 -o \"$DL\" \"$u\" >> \"$LOG\" 2>&1",
      "      R=$?",
      "    fi",
      "    SZ=$(stat -c %s \"$DL\" 2>/dev/null || echo 0)",
      "    case \"$SZ\" in ''|*[!0-9]*) SZ=0;; esac",
      "    if [ \"$R\" = \"0\" ] && { [ \"$TOTAL\" = \"0\" ] || [ \"$SZ\" -ge \"$TOTAL\" ]; }; then DONE=1; break; fi",
      "    if [ \"$TOTAL\" != \"0\" ] && [ \"$SZ\" -ge \"$TOTAL\" ]; then DONE=1; break; fi",
      "    sleep 1",
      "  done",
      "}",
      "",
      "DONE=0; R=1; M=\"\"; SZ=0; NORANGE=0",
      "if [ \"$K\" -ge 1 ] && [ \"$TOTAL\" -gt 0 ]; then",
      "  NSEG=$(( (TOTAL + 3145727) / 3145728 ))",
      "  [ \"$NSEG\" -lt 4 ] && NSEG=4",
      "  CAP=10",
      "  [ \"$K\" -le 1 ] && CAP=6",
      "  [ \"$MAXSEG\" -gt 0 ] && CAP=$MAXSEG",
      "  [ \"$NSEG\" -gt \"$CAP\" ] && NSEG=$CAP",
      "  SEGSZ=$(( (TOTAL + NSEG - 1) / NSEG ))",
      "  st \"STEP=download\" \"GOT=$(sumgot)\" \"TOTAL=$TOTAL\" \"NSEG=$NSEG\" \"NDONE=0\" \"N=$N\" \"IDX=\" \"KLINE=$K\" \"MIRROR=\" \"MSG=\u5206\u6bb5\u5e76\u53d1\u4e0b\u8f7d($NSEG\u6bb5/$K\u7ebf)\" \"RC=-\"",
      "  PIDS=\"\"",
      "  i=0",
      "  while [ \"$i\" -lt \"$NSEG\" ]; do",
      "    s=$(( i * SEGSZ ))",
      "    e=$(( s + SEGSZ - 1 ))",
      "    [ \"$e\" -ge \"$TOTAL\" ] && e=$(( TOTAL - 1 ))",
      "    want=$(( e - s + 1 ))",
      "    pf=\"$PARTS/part_$i\"",
      "    have=$(partsz \"$i\")",
      "    if [ \"$have\" -lt \"$want\" ]; then",
      "      idx=$(( i % K ))",
      "      u=$(sed -n \"$(( idx + 1 ))p\" \"$DIR/dl.fast\")",
      "      (",
      "        tf=\"$PARTS/tmp_$i\"",
      "        round=0",
      "        while [ \"$round\" -lt 6 ]; do",
      "          round=$((round+1))",
      "          cur=$(partsz \"$i\")",
      "          [ \"$cur\" -ge \"$want\" ] && break",
      "          st2=$(( s + cur ))",
      "          code=$(\"$CURL\" -fL -m 1500 --tcp-nodelay --retry 2 --retry-all-errors --retry-connrefused --retry-delay 2 --connect-timeout 20 --speed-limit 8192 --speed-time 20 -r ${st2}-${e} -o \"$tf\" -w '%{http_code}' \"$u\" 2>>\"$LOG\")",
      "          tsz=$(stat -c %s \"$tf\" 2>/dev/null || echo 0)",
      "          case \"$tsz\" in ''|*[!0-9]*) tsz=0;; esac",
      "          case \"$code\" in",
      "            206)",
      "              exp=$(( e - st2 + 1 ))",
      "              [ \"$tsz\" -gt \"$exp\" ] && tsz=$exp",
      "              if [ \"$tsz\" -gt 0 ]; then head -c \"$tsz\" \"$tf\" >> \"$pf\"; fi",
      "              ;;",
      "            200)",
      "              if [ \"$tsz\" -ge 1000000 ]; then touch \"$PARTS/.norange\"; cp -f \"$tf\" \"$WHOLE\" 2>/dev/null; fi",
      "              rm -f \"$tf\"; break",
      "              ;;",
      "            *) : ;;",
      "          esac",
      "          rm -f \"$tf\"",
      "          [ \"$round\" = \"1\" ] || sleep $(( round * 2 ))",
      "        done",
      "      ) &",
      "      PIDS=\"$PIDS $!\"",
      "      sleep 0.3",
      "    fi",
      "    i=$((i+1))",
      "  done",
      "  for p in $PIDS; do wait \"$p\" 2>/dev/null; done",
      "  [ -f \"$PARTS/.norange\" ] && NORANGE=1",
      "  NDONE=0",
      "  allok=1",
      "  i=0",
      "  while [ \"$i\" -lt \"$NSEG\" ]; do",
      "    s=$(( i * SEGSZ ))",
      "    e=$(( s + SEGSZ - 1 ))",
      "    [ \"$e\" -ge \"$TOTAL\" ] && e=$(( TOTAL - 1 ))",
      "    want=$(( e - s + 1 ))",
      "    sz=$(partsz \"$i\")",
      "    if [ \"$sz\" = \"$want\" ]; then NDONE=$((NDONE+1)); else allok=0; fi",
      "    i=$((i+1))",
      "  done",
      "  if [ \"$allok\" = \"1\" ] && [ \"$NORANGE\" = \"0\" ]; then",
      "    tot=$(sumgot)",
      "    if [ \"$tot\" -gt $(( TOTAL + TOTAL / 5 )) ]; then",
      "      NORANGE=0; allok=0",
      "      st \"STEP=error\" \"GOT=$tot\" \"TOTAL=$TOTAL\" \"NSEG=$NSEG\" \"NDONE=$NDONE\" \"N=$N\" \"MSG=\u4e0b\u8f7d\u91cf\u5f02\u5e38(\u8d85\u8fc7\u5305\u4f53\u79ef)\uff0c\u5df2\u4e2d\u6b62\" \"RC=70\"",
      "    fi",
      "  fi",
      "  if [ \"$allok\" = \"1\" ] && [ \"$NORANGE\" = \"0\" ]; then",
      "    : > \"$DL\"",
      "    i=0",
      "    while [ \"$i\" -lt \"$NSEG\" ]; do cat \"$PARTS/part_$i\" >> \"$DL\"; i=$((i+1)); done",
      "    SZ=$(stat -c %s \"$DL\" 2>/dev/null || echo 0)",
      "    DONE=1; R=0",
      "  else",
      "    DONE=0",
      "    [ \"$R\" = \"1\" ] && R=66",
      "  fi",
      "fi",
      "",
      "if [ \"$DONE\" != \"1\" ] && [ -f \"$WHOLE\" ]; then",
      "  ws=$(stat -c %s \"$WHOLE\" 2>/dev/null || echo 0)",
      "  case \"$ws\" in ''|*[!0-9]*) ws=0;; esac",
      "  if [ \"$ws\" -ge 1000000 ] && { [ \"$TOTAL\" = \"0\" ] || [ \"$ws\" -ge \"$TOTAL\" ]; }; then",
      "    rm -f \"$DL\"; mv -f \"$WHOLE\" \"$DL\" 2>/dev/null; SZ=$ws; DONE=1; R=0; NORANGE=1",
      "  fi",
      "fi",
      "",
      "if [ \"$DONE\" != \"1\" ]; then",
      "  if [ \"$NORANGE\" = \"1\" ] || [ \"$K\" -lt 1 ] || [ \"$TOTAL\" = \"0\" ]; then",
      "    single_dl",
      "  else",
      "    single_dl",
      "  fi",
      "fi",
      "",
      "# (3) \u6821\u9a8c\u843d\u4f4d",
      "SZ=$(stat -c %s \"$DL\" 2>/dev/null || echo 0)",
      "case \"$SZ\" in ''|*[!0-9]*) SZ=0;; esac",
      "if [ \"$DONE\" = \"1\" ] && [ \"$SZ\" -ge 1000000 ]; then",
      "  st \"STEP=verify\" \"GOT=$SZ\" \"TOTAL=$TOTAL\" \"NSEG=${NSEG:-0}\" \"NDONE=${NDONE:-0}\" \"N=$N\" \"MSG=\u6821\u9a8c\u5e76\u843d\u4f4d\" \"RC=0\"",
      "  OLDVER=$(cat \"$DIR/.ver\" 2>/dev/null)",
      "  chmod 755 \"$DL\" 2>/dev/null",
      "  if ! mv -f \"$DL\" \"$BIN\" 2>/dev/null; then",
      "    st \"STEP=error\" \"GOT=$SZ\" \"TOTAL=$TOTAL\" \"MSG=\u843d\u4f4d\u5931\u8d25(\u5b58\u50a8\u7a7a\u95f4\u4e0d\u8db3?)\" \"RC=34\"",
      "    clean_data",
      "    exit 34",
      "  fi",
      "  H=$(\"$BIN\" --help 2>&1); HR=$?",
      "  NEWV=$(grep -ao 'mod.github.com/yetone/magpie.v[0-9][0-9.]*' \"$BIN\" 2>/dev/null | head -1 | sed 's/.*magpie.v/v/')",
      "  NEWV=${NEWV:-unknown}",
      "  echo \"$NEWV\" > \"$DIR/.ver\" 2>/dev/null",
      "  clean_data",
      "  rm -f \"$DIR/dl.log\"",
      "  st \"STEP=done\" \"GOT=$SZ\" \"TOTAL=$TOTAL\" \"NSEG=${NSEG:-0}\" \"NDONE=${NDONE:-0}\" \"N=$N\" \"MSG=\u5df2\u5b89\u88c5 $NEWV\" \"RC=0\" \"VER=$NEWV\" \"OLDVER=$OLDVER\" \"HELP_RC=$HR\"",
      "else",
      "  SZ=$(sumgot)",
      "  st \"STEP=error\" \"GOT=$SZ\" \"TOTAL=$TOTAL\" \"NSEG=${NSEG:-0}\" \"NDONE=${NDONE:-0}\" \"N=$N\" \"MIRROR=$M\" \"MSG=\u6240\u6709\u7ebf\u8def\u5747\u5931\u8d25\" \"RC=${R:-1}\"",
      "  clean_data",
      "  rm -f \"$DIR/dl.log\"",
      "fi",
      "# 收尾：进程自己退出后不再需要 pid 文件（state 保留给界面显示结果）",
      "rm -f \"$DIR/dl.pid\"",
    ];
    return L.join('\n');
  }

  /* 启动编排器（脱离前台；整个下载/落位在设备端完成，页面断了也继续跑） */
  function dlStartScript(urls, maxSeg) {
    return head() + '\n' + [
      'printf %s ' + sq(b64utf8(buildOrchScript(urls, maxSeg))) + ' | base64 -d > "$DIR/dl.sh"',
      'chmod 700 "$DIR/dl.sh"',
      'OP=$(cat "$DIR/dl.pid" 2>/dev/null)',
      'if [ -n "$OP" ]; then kill -9 -"$OP" 2>/dev/null; kill -9 "$OP" 2>/dev/null; fi',
      'rm -f "$DIR/dl.state" "$DIR/dl.whole" "$DIR"/dl.hdr.*',
      'if command -v setsid >/dev/null 2>&1; then setsid sh "$DIR/dl.sh" >/dev/null 2>&1 & else nohup sh "$DIR/dl.sh" >/dev/null 2>&1 & fi',
      'echo $! > "$DIR/dl.pid"',
      'echo "DLPID=$(cat "$DIR/dl.pid" 2>/dev/null)"'
    ].join('\n');
  }

  /* 读状态：state 文件（STEP/TOTAL/MIRROR/...）+ 实时 GOT（stat）+ ALIVE */
  /* 读状态：state 文件（STEP/TOTAL/...）+ 实时 GOT（各部分大小求和）+ ALIVE */
  function dlPollScript() {
    return head(true) + '\n' + [
      'S="$DIR/dl.state"',
      'STEP=""',
      '[ -f "$S" ] && { cat "$S"; STEP=$(sed -n "s/^STEP=//p" "$S" | head -1); }',
      /* 仅在进行中才用实时字节覆盖 GOT；done/error 时保留 state 里已落位的真实大小，避免 mv 后算成 0 */
      'case "$STEP" in',
      '  done|error) : ;;',
      '  *)',
      '    G=0',
      '    if [ -d "$DIR/dl.parts" ]; then for f in "$DIR"/dl.parts/part_*; do [ -f "$f" ] || continue; s=$(stat -c %s "$f" 2>/dev/null || echo 0); case "$s" in ""|*[!0-9]*) s=0;; esac; G=$((G+s)); done; fi',
      '    if [ -f "$DIR/magpie.dl" ]; then s=$(stat -c %s "$DIR/magpie.dl" 2>/dev/null || echo 0); case "$s" in ""|*[!0-9]*) s=0;; esac; G=$((G+s)); fi',
      '    echo "GOT=$G"',
      '  ;;',
      'esac',
      'P=$(cat "$DIR/dl.pid" 2>/dev/null)',
      'echo "DLPID=${P:-}"',
      'if [ -n "$P" ] && kill -0 "$P" 2>/dev/null; then echo "ALIVE=1"; else echo "ALIVE=0"; fi'
    ].join('\n');
  }

  function dlKillScript() {
    return head(true) + '\n' + [
      'P=$(cat "$DIR/dl.pid" 2>/dev/null)',
      'if [ -n "$P" ]; then kill -9 -"$P" 2>/dev/null; kill -9 "$P" 2>/dev/null; echo "killed $P"; else echo "no live dl"; fi',
      'rm -f "$DIR/dl.pid"'
    ].join('\n');
  }

  /* 停止下载并彻底清理残留：杀进程组 + 删分段/半成品/状态文件，绝不留垃圾 */
  function dlCleanScript() {
    return head(true) + '\n' + [
      'P=$(cat "$DIR/dl.pid" 2>/dev/null)',
      'if [ -n "$P" ]; then kill -9 -"$P" 2>/dev/null; kill -9 "$P" 2>/dev/null; fi',
      'rm -f "$DIR/dl.pid"',
      'rm -rf "$DIR/dl.parts"',
      'rm -f "$DIR/magpie.dl" "$DIR/dl.whole" "$DIR/dl.state" "$DIR/dl.sig" "$DIR/dl.best" "$DIR/dl.fast" "$DIR/dl.rc" "$DIR/dl.log"',
      'rm -f "$DIR"/dl.hdr.*',
      'echo "cleaned"'
    ].join('\n');
  }

  /* 失败/中止后的兜底清理：只清临时下载物，不动已装好的二进制与配置 */
  function cleanupTempsScript() {
    return head(true) + '\n' + [
      'P=$(cat "$DIR/dl.pid" 2>/dev/null)',
      'if [ -n "$P" ]; then kill -9 -"$P" 2>/dev/null; kill -9 "$P" 2>/dev/null; fi',
      'rm -f "$DIR/dl.pid"',
      'rm -rf "$DIR/dl.parts"',
      'rm -f "$DIR/magpie.dl" "$DIR/dl.whole" "$DIR/dl.state" "$DIR/dl.sig" "$DIR/dl.best" "$DIR/dl.fast" "$DIR/dl.rc" "$DIR/dl.log"',
      'rm -f "$DIR"/dl.hdr.*',
      'echo "swept"'
    ].join('\n');
  }

  /* 线路测速（诊断）：对每条候选镜像拉 512KB，打印 http 码 / 速度 / 耗时 */
  function netCheckScript(urls) {
    return head(true) + '\n' + [
      'CURL=""',
      'for c in ' + sq(CURL_ABS) + ' "$(command -v curl 2>/dev/null)"; do',
      '  [ -n "$c" ] && [ -x "$c" ] && CURL="$c" && break',
      'done',
      'if [ -z "$CURL" ]; then echo "设备上没有可用的 curl"; exit 3; fi',
      'echo "== 线路测速（各拉 512KB 实测）=="',
      'NCLIST=' + sq(urls.join('\n')),
      'for u in $NCLIST; do',
      '  M=$(printf "%s" "$u" | sed "s#^https*://##; s#/.*##")',
      '  [ -z "$M" ] && M="(直连 github.com)"',
      '  r=$("$CURL" -s -o /dev/null -m 15 -r 0-524287 -w "%{http_code} %{speed_download} %{time_total}" "$u" 2>/dev/null)',
      '  code=$(printf "%s" "$r" | cut -d" " -f1); sp=$(printf "%s" "$r" | cut -d" " -f2 | cut -d. -f1); tt=$(printf "%s" "$r" | cut -d" " -f3)',
      '  case "$sp" in ""|*[!0-9]*) sp=0;; esac',
      '  kb=$((sp / 1024))',
      '  echo "$M  HTTP ${code:-?}  ${kb} KB/s  ${tt}s"',
      'done'
    ].join('\n');
  }

  /* ---------- 步骤 / 进度渲染 ---------- */
  var DL_STEPS = [
    ['version', '① 获取版本'],
    ['download', '② 下载'],
    ['verify', '③ 校验落位'],
    ['done', '④ 完成']
  ];
  var STEP_ORDER = { version: 0, probe: 1, download: 1, verify: 2, done: 3, error: 2 };

  function showProgress(show) {
    var p = document.getElementById('mpgProg');
    if (p) p.style.display = show ? '' : 'none';
  }

  function renderProgress(kv, speed) {
    showProgress(true);
    var step = kv.STEP || 'download';
    var order = STEP_ORDER[step];
    if (order === undefined) order = 1;
    /* 「停止下载」只在真正进行中（测速/下载/校验）才显示，完成或出错时隐藏 */
    var cw = document.getElementById('mpgCancelWrap');
    if (cw) cw.style.display = (step === 'probe' || step === 'download' || step === 'verify') ? '' : 'none';
    var stepsEl = document.getElementById('mpgSteps');
    if (stepsEl) {
      stepsEl.innerHTML = DL_STEPS.map(function (s, i) {
        var cls = 'mpg-step' + (i < order ? ' done' : '') + (i === order ? ' cur' : '') + (step === 'error' && i === order ? ' err' : '');
        return '<span class="' + cls + '">' + esc(s[1]) + '</span>';
      }).join('<span class="mpg-step-sep">→</span>');
    }
    var got = parseInt(kv.GOT || '0', 10) || 0;
    var total = parseInt(kv.TOTAL || '0', 10) || 0;
    var pct = total > 0 ? Math.min(100, Math.floor(got / total * 100)) : 0;
    var bar = document.getElementById('mpgBar');
    if (bar) bar.style.width = (total > 0 ? pct : (step === 'done' ? 100 : 8)) + '%';
    var txt = document.getElementById('mpgProgText');
    if (txt) {
      var mb = (got / 1048576).toFixed(1);
      var tot = total > 0 ? (total / 1048576).toFixed(1) + ' MB' : '? MB';
      var line = '';
      if (step === 'done') {
        var db = got > 0 ? got : total;
        line = '✓ ' + (kv.MSG || '完成') + (db > 0 ? ' · ' + (db / 1048576).toFixed(1) + ' MB' : '');
      } else if (step === 'error') {
        line = '✗ ' + (kv.MSG || '下载失败') + (kv.RC ? '（rc=' + kv.RC + '）' : '');
      } else if (step === 'probe') {
        line = kv.MSG || '测速选路…';
        if (kv.IDX && kv.N) line += '（' + kv.IDX + '/' + kv.N + '）';
        if (kv.MIRROR) line += ' · ' + kv.MIRROR;
      } else {
        line = mb + ' / ' + tot + (total > 0 ? ' · ' + pct + '%' : '');
        if (speed > 0) line += ' · ' + (speed / 1024).toFixed(0) + ' KB/s';
        if (total > 0 && speed > 1024) {
          var remain = Math.max(0, Math.round((total - got) / speed));
          line += ' · 剩余 ' + (remain >= 60 ? Math.floor(remain / 60) + '分' + (remain % 60) + '秒' : remain + '秒');
        }
        var idx = parseInt(kv.IDX || '0', 10) || 0;
        var nCand = parseInt(kv.N || '0', 10) || 0;
        var nseg = parseInt(kv.NSEG || '0', 10) || 0;
        var kline = parseInt(kv.KLINE || '0', 10) || 0;
        if (idx > 0 && nCand > 0) line += ' · 线路 ' + idx + '/' + nCand;
        else if (nseg > 1 && nCand > 0) line += ' · 候选 ' + nCand + ' 条';
        if (nseg > 1) line += ' · ' + nseg + ' 段并发' + (kline > 0 ? '（' + kline + ' 条线路）' : '');
        if (kv.MIRROR) line += ' · ' + kv.MIRROR;
      }
      txt.textContent = line;
    }
  }

  /* 轮询设备端直到 done/error；页面关闭时通过 S.dlWatch=false 让本循环安静退出（下载仍在设备端继续） */
  async function watchInstall(out) {
    S.dlWatch = true;
    var lastSz = 0, lastT = Date.now(), speed = 0, t0 = Date.now(), kv = null, p;
    while (S.dlWatch) {
      p = await rootSh(dlPollScript(), 20000);
      kv = parseKv(p.ok ? p.out : '');
      if (!p.ok) { await sleep(1500); continue; }
      var got = parseInt(kv.GOT || '0', 10) || 0;
      var now = Date.now();
      if (now > lastT) {
        var inst = (got - lastSz) / ((now - lastT) / 1000);
        if (inst >= 0) speed = speed > 0 ? speed * 0.6 + inst * 0.4 : inst;
      }
      lastSz = got; lastT = now;
      S.dlActive = (kv.STEP === 'probe' || kv.STEP === 'download' || kv.STEP === 'verify');
      renderProgress(kv, speed);
      if (kv.STEP === 'done') { S.dlActive = false; S.dlWatch = false; return kv; }
      if (kv.STEP === 'error') { S.dlActive = false; S.dlWatch = false; try { await rootSh(cleanupTempsScript(), 20000); } catch (e2) {} throw new Error(kv.MSG || '下载失败'); }
      if (kv.ALIVE === '0') {
        // 进程已退出但状态仍是 download：再多读一次确认，避免竞态
        await sleep(1200);
        var p2 = await rootSh(dlPollScript(), 15000);
        var kv2 = parseKv(p2.ok ? p2.out : '');
        if (kv2.STEP === 'done') { S.dlActive = false; S.dlWatch = false; renderProgress(kv2, 0); return kv2; }
        if (kv2.STEP === 'error') { S.dlActive = false; S.dlWatch = false; renderProgress(kv2, 0); try { await rootSh(cleanupTempsScript(), 20000); } catch (e3) {} throw new Error(kv2.MSG || '下载失败'); }
        S.dlActive = false; S.dlWatch = false;
        try { await rootSh(cleanupTempsScript(), 20000); } catch (e4) {}
        throw new Error('下载进程已退出，未完成（' + (kv.MSG || '') + '）。临时文件已清理。');
      }
      if (now - t0 > 45 * 60000) { S.dlWatch = false; try { await rootSh(cleanupTempsScript(), 20000); } catch (e5) {} throw new Error('更新超时（45 分钟），临时文件已清理'); }
      await sleep(1500);
    }
    return null; // 页面切走，静默退出
  }

  /* 点击入口：启动设备端编排 → 轮询展示进度 */
  async function downloadInstall(url, out, mirrors, maxSeg) {
    mirrors = mirrors || currentMirrors();
    var urls = mirrors.map(function (m) { return m + url; });
    var s = await rootSh(dlStartScript(urls, maxSeg || maxSegFromUi()), 30000);
    if (!s.ok) throw new Error('启动下载失败：' + (s.out || ''));
    return await watchInstall(out);
  }

  /* 页面回到部署页时调用：若有正在进行的下载，接着看；已完成的补个提示 */
  async function resumeDownload() {
    if (S.dlWatch) return;
    var p = await rootSh(dlPollScript(), 15000);
    if (!p.ok) return;
    var kv = parseKv(p.out || '');
    if (kv.STEP === 'download' || kv.STEP === 'verify') {
      if (kv.ALIVE === '1') {
        renderProgress(kv, 0);
        watchInstall(null).catch(function (e) {
          var o = document.getElementById('mpgOut');
          if (o) o.textContent = '更新失败：' + e.message;
        });
        buildRunQuiet();
        refreshStatus();
      }
    } else if (kv.STEP === 'done') {
      renderProgress(kv, 0);
      await refreshAfterInstall(kv);
    } else if (kv.STEP === 'error') {
      renderProgress(kv, 0);
    }
  }

  /* 按 S 里的缓存状态渲染「最新版本」一行与更新按钮；任何时候都可安全调用 */
  /* 读设备上的加速器配置 */
  function mirrorCfgReadScript() {
    return head(true) + '\n' + [
      'CFG1=' + sq(CFG_PRIMARY),
      'CFG2=' + sq(CFG_FALLBACK),
      'F=""',
      'for c in "$CFG1" "$CFG2"; do [ -f "$c" ] && F="$c" && break; done',
      'if [ -z "$F" ]; then echo "CFG_EXISTS=0"; echo "CFG_PATH=$CFG1"; exit 0; fi',
      'echo "CFG_EXISTS=1"',
      'echo "CFG_PATH=$F"',
      'M=$(grep -m1 "^mirrors=" "$F" 2>/dev/null | sed "s/^mirrors=//")',
      'N=$(grep -m1 "^nseg=" "$F" 2>/dev/null | sed "s/^nseg=//")',
      'echo "MIRRORS_RAW=$M"',
      'echo "NSEG_RAW=$N"',
      'exit 0'
    ].join('\n');
  }

  /* 写设备上的加速器配置（主存 /storage/emulated/0，失败退到私有目录） */
  function mirrorCfgSaveScript(mirrors, nseg) {
    var m = String(mirrors == null ? '' : mirrors).replace(/[\r\n]+/g, ' ').trim();
    var n = String(nseg == null ? '' : nseg).replace(/[^0-9]/g, '');
    var body = 'mirrors=' + m + '\n' + 'nseg=' + n + '\n';
    return head() + '\n' + [
      'CFG1=' + sq(CFG_PRIMARY),
      'CFG2=' + sq(CFG_FALLBACK),
      'BODY=' + sq(body),
      'OK=""',
      'if ( printf "%s" "$BODY" > "$CFG1.mpg.tmp" ) 2>/dev/null; then mv -f "$CFG1.mpg.tmp" "$CFG1" 2>/dev/null && OK="$CFG1"; fi',
      'if [ -z "$OK" ]; then if ( printf "%s" "$BODY" > "$CFG2.mpg.tmp" ) 2>/dev/null; then mv -f "$CFG2.mpg.tmp" "$CFG2" 2>/dev/null && OK="$CFG2"; fi; fi',
      'rm -f "$CFG1.mpg.tmp" "$CFG2.mpg.tmp" 2>/dev/null',
      'if [ -z "$OK" ]; then echo "SAVED=0"; exit 5; fi',
      'chmod 644 "$OK" 2>/dev/null',
      'echo "SAVED=1"',
      'echo "CFG_PATH=$OK"',
      'wc -c < "$OK" 2>/dev/null | tr -d " " | sed "s/^/CFG_SIZE=/"',
      'exit 0'
    ].join('\n');
  }

  function applyUpdateUi() {
    var eL = document.getElementById('mpgLatest');
    if (eL) {
      if (S.updLoading) eL.textContent = '检测中…';
      else if (S.latest) eL.textContent = S.latest + (S.hasUpdate ? '  ← 有新版' : '  （已是最新）');
      else if (S.updTried) eL.textContent = '未获取（点「检测更新」重试）';
      else eL.textContent = '待检测';
    }
    var st = S.state || {};
    var installed = parseInt(st.BINSZ || '0', 10) > 0 || (st.BINSZ === undefined && !!S.curVer);
    var btn = document.getElementById('mpgUpdBtn');
    if (btn) {
      if (!installed) { btn.style.display = ''; btn.textContent = '立即部署（自动下载最新版）'; }
      else if (S.hasUpdate) { btn.style.display = ''; btn.textContent = '一键更新到最新版'; }
      else { btn.style.display = 'none'; }
    }
  }

  async function checkUpdate(silent) {
    if (S.updLoading) return { latest: S.latest, cur: S.curVer, has: S.hasUpdate, busy: true };
    S.updLoading = true;
    S.updTried = true;
    S.updChecked = Date.now();
    applyUpdateUi();
    try {
      var r = await rootSh(checkUpdateScript(), 30000);
      var kv = parseKv(r.ok ? r.out : '');
      var latest = (kv.LATEST && kv.LATEST !== 'unknown') ? kv.LATEST : '';
      var cur = (kv.CUR && kv.CUR !== 'unknown') ? kv.CUR : '';
      if (latest) S.latest = latest;
      if (cur) S.curVer = cur;
      S.hasUpdate = !!(S.latest && S.curVer && cmpVer(S.latest, S.curVer) > 0);
      if (!silent) {
        if (!latest && !S.latest) toast('检测失败：网络不通或接口异常（已试直连 / jsDelivr / GitHub API），稍后重试', 'err');
        else if (S.hasUpdate) toast('发现新版本 ' + S.latest + '（当前 ' + (S.curVer || '未安装') + '）', 'ok');
        else toast('已是最新版本 ' + (S.curVer || S.latest), 'ok');
      }
    } catch (e) {
      if (!silent) toast('检测出错：' + (e && e.message ? e.message : e), 'err');
    } finally {
      S.updLoading = false;
      applyUpdateUi();
    }
    return { latest: S.latest, cur: S.curVer, has: S.hasUpdate };
  }

  /* 安装/更新完成后：立刻把界面上的「已装版本 / 最新版本 / 按钮」刷成最新真实状态 */
  async function refreshAfterInstall(kv) {
    kv = kv || {};
    var v = (kv.VER && kv.VER !== 'unknown') ? kv.VER : '';
    if (v) { S.curVer = v; S.hasUpdate = !!(S.latest && cmpVer(S.latest, v) > 0); }
    /* 先用已知信息立即更新「已装 magpie」，不等 root 查询 */
    var cv = document.getElementById('mpgCurVer');
    if (cv && v) {
      var known = parseInt(kv.GOT || '0', 10) || parseInt(kv.TOTAL || '0', 10) || 0;
      var mb = known > 0 ? (Math.round(known / 1048576 * 10) / 10 + ' MB') : '';
      cv.textContent = v + (mb ? ' · ' + mb : '');
    }
    renderProgress({ STEP: 'done', GOT: kv.GOT || '', TOTAL: kv.TOTAL || '', MSG: v ? ('已安装 ' + v) : '完成' }, 0);
    try { await buildRunQuiet(); } catch (e) {}
    try { await refreshStatus(); } catch (e) {}
    /* 用二进制实际大小校正（refreshStatus 已从 BINSZ 取真实值，这里同步进度条文本） */
    try {
      var sz = S.state && parseInt(S.state.BINSZ || '0', 10) || 0;
      if (sz > 0) { renderProgress({ STEP: 'done', GOT: sz, TOTAL: sz, MSG: v ? ('已安装 ' + v) : '完成' }, 0); }
    } catch (e) {}
    applyUpdateUi();
    try { await checkUpdate(true); } catch (e) {}
    applyUpdateUi();
    /* 安装成功后也不留临时残留（分段/半成品/日志），只保留已装的二进制 */
    try { await rootSh(cleanupTempsScript(), 20000); } catch (e) {}
  }

  function downloadScript(url, mirror) {
    return head() + '\n' + [
      'URL=' + sq(url),
      'DL="$DIR/magpie.dl"',
      'rm -f "$DL"',
      'cd "$DIR" || exit 31',
      'if command -v curl >/dev/null 2>&1; then',
      '  curl -fL --connect-timeout 12 --max-time 90 --retry 2 --retry-delay 1 -o "$DL" "$URL" 2>&1 | tail -5',
      'elif command -v wget >/dev/null 2>&1; then',
      '  wget -T 20 -t 2 -O "$DL" "$URL" 2>&1 | tail -5',
      'else',
      '  echo "设备上没有 curl 也没有 wget，请改用「路径安装」或「上传安装」"; exit 32',
      'fi',
      'SZ=$(stat -c %s "$DL" 2>/dev/null || echo 0)',
      'if [ "$SZ" -lt 1000000 ]; then echo "下载失败或文件不完整: $SZ 字节"; rm -f "$DL"; exit 33; fi',
      'chmod 755 "$DL"',
      'mv -f "$DL" "$BIN"',
      'echo "SIZE=$SZ"',
      'H=$("$BIN" --help 2>&1); R=$?',
      'echo "$H" | head -3',
      'echo "HELP_RC=$R"',
      'if [ "$R" != "0" ]; then echo "[!] 下载到的文件无法执行：可能不是 arm64 Android 版"; fi',
      'echo "--- 版本 ---"',
      'NEWV=$(grep -ao "mod.github.com/yetone/magpie.v[0-9][0-9.]*" "$BIN" 2>/dev/null | head -1 | sed "s/.*magpie.v/v/")',
      'NEWV=${NEWV:-unknown}',
      'echo "$NEWV" > "$DIR/.ver" 2>/dev/null',
      'echo "VER=$NEWV"',
      'if [ -f "$PIDF" ] && kill -0 "$(cat "$PIDF" 2>/dev/null)" 2>/dev/null; then echo "[i] 服务仍在跑旧进程，回状态页点「重启」才切到新版本"; fi',
    ].join('\n');
  }

  function runScriptBody() {
    return [
      '#!/system/bin/sh',
      '# made by magpie-f50 plugin',
      'DIR=' + sq(DIR),
      'BIN="$DIR/magpie"',
      'PIDF="$DIR/magpie.pid"',
      'LOG="$DIR/magpie.log"',
      'mkdir -p "$DIR/home" "$DIR/tmp"',
      'if [ -f "$PIDF" ]; then',
      '  P=$(cat "$PIDF" 2>/dev/null)',
      '  if [ -n "$P" ] && kill -0 "$P" 2>/dev/null; then exit 0; fi',
      'fi',
      'P=$(pidof magpie 2>/dev/null | awk "{print \\$1}")',
      'if [ -n "$P" ]; then echo "$P" > "$PIDF"; exit 0; fi',
      'if [ ! -x "$BIN" ]; then echo "[$(date "+%m-%d %H:%M:%S")] binary missing: $BIN" >> "$LOG"; exit 1; fi',
      'if [ -f "$DIR/env.sh" ]; then . "$DIR/env.sh"; fi',
      'export HOME="$DIR/home"',
      'export XDG_CONFIG_HOME="$DIR/home/.config"',
      'export XDG_STATE_HOME="$DIR/home/.local/state"',
      'export XDG_DATA_HOME="$DIR/home/.local/share"',
      'export XDG_CACHE_HOME="$DIR/home/.cache"',
      'export TMPDIR="$DIR/tmp"',
      'cd "$DIR" || exit 1',
      'NOWEB=0',
      'case "$MAGPIE_WEB_ADDR" in off|none|0|no) NOWEB=1 ;; esac',
      'WEBA="$MAGPIE_WEB_ADDR"',
      'if [ "$NOWEB" = "0" ] && [ -z "$WEBA" ]; then WEBA="0.0.0.0:3040"; fi',
      'ARGS="serve"',
      'if [ "$NOWEB" = "0" ]; then ARGS="$ARGS --web=$WEBA"; fi',
      'echo "[$(date "+%m-%d %H:%M:%S")] starting magpie $ARGS ($(cat "$DIR/version" 2>/dev/null))" >> "$LOG"',
      '( "$BIN" $ARGS >> "$LOG" 2>&1 </dev/null & echo $! > "$PIDF" )',
      'sleep 1',
      'P=$(cat "$PIDF" 2>/dev/null)',
      'if [ -n "$P" ] && kill -0 "$P" 2>/dev/null; then',
      '  echo "[$(date "+%m-%d %H:%M:%S")] started pid=$P" >> "$LOG"',
      'else',
      '  echo "[$(date "+%m-%d %H:%M:%S")] start failed, see log" >> "$LOG"',
      'fi'
    ].join('\n');
  }

  function buildRunScript() {
    return head() + '\n' + [
      'B64=' + sq(b64utf8(runScriptBody())),
      'printf "%s" "$B64" | base64 -d > "$RUN"',
      'chmod 755 "$RUN"',
      'echo "RUN=$RUN"'
    ].join('\n');
  }

  function startScript() {
    return head() + '\n' + [
      '[ -x "$RUN" ] || { echo "run.sh 不存在，请先保存配置/部署"; exit 41; }',
      'sh "$RUN"',
      'sleep 1',
      'P=$(cat "$PIDF" 2>/dev/null)',
      'if [ -n "$P" ] && kill -0 "$P" 2>/dev/null; then echo "OK pid=$P"; else echo "FAILED（见日志）"; tail -n 12 "$LOG" 2>/dev/null; exit 42; fi'
    ].join('\n');
  }

  function stopScript(noExit) {
    return head() + '\n' + [
      'P=""',
      'if [ -f "$PIDF" ]; then P=$(cat "$PIDF" 2>/dev/null); fi',
      'if [ -n "$P" ] && kill -0 "$P" 2>/dev/null; then kill -TERM "$P" 2>/dev/null; fi',
      'i=0',
      'while [ $i -lt 8 ]; do',
      '  if [ -z "$P" ] || ! kill -0 "$P" 2>/dev/null; then break; fi',
      '  sleep 1; i=$((i+1))',
      'done',
      'if [ -n "$P" ] && kill -0 "$P" 2>/dev/null; then kill -KILL "$P" 2>/dev/null; fi',
      'for q in $(pidof magpie 2>/dev/null); do kill -KILL "$q" 2>/dev/null; done',
      'rm -f "$PIDF"',
      'echo "STOPPED"',
      'tail -n 4 "$LOG" 2>/dev/null',
      noExit ? 'true' : 'exit 0'
    ].join('\n');
  }

  // 受管变量：由表单控件负责，绝不允许从「附加环境变量」里重复写入
  var MANAGED_RE = new RegExp('^(?:export\\s+)?(?:MAGPIE_ADDR|MAGPIE_WEB_ADDR|MAGPIE_WEB_KEY|MAGPIE_NO_ACCOUNTS|MAGPIE_DEBUG|DO_NOT_TRACK)\\s*=');

  function envScript(cfg) {
    var body = [
      '# magpie on F50 —— 由插件生成，改完记得在插件里再保存一次',
      'export MAGPIE_ADDR=' + sq(cfg.addr || DEFAULT_ADDR),
      'export MAGPIE_NO_ACCOUNTS=' + sq(cfg.noAccounts ? '1' : '0'),
      'export DO_NOT_TRACK=' + sq(cfg.noTrack ? '1' : '0')
    ];
    if (cfg.debug) body.push('export MAGPIE_DEBUG="1"');
    if (cfg.webAddr && cfg.webAddr.trim()) body.push('export MAGPIE_WEB_ADDR=' + sq(cfg.webAddr.trim()));
    if (cfg.webKey && cfg.webKey.trim()) body.push('export MAGPIE_WEB_KEY=' + sq(cfg.webKey.trim()));
    if (cfg.extra && cfg.extra.trim()) {
      var keep = cfg.extra.split('\n').filter(function (l) { return l.trim() && !MANAGED_RE.test(l.trim()); });
      if (keep.length) body.push(keep.join('\n'));
    }
    var text = body.join('\n') + '\n';
    return head() + '\n' + [
      'printf "%s" ' + sq(b64utf8(text)) + ' | base64 -d > "$ENVF"',
      'chmod 600 "$ENVF"',
      'echo "--- env.sh ---"',
      'cat "$ENVF"'
    ].join('\n');
  }

  function readEnvScript() {
    return head(true) + '\n' + [
      'if [ -f "$ENVF" ]; then cat "$ENVF"; else echo "__NONE__"; fi'
    ].join('\n');
  }

  function diagScript() {
    return head(true) + '\n' + [
      'echo "== 身份"; whoami; id 2>/dev/null | head -1',
      'echo "== 高级功能 sock"; ls -l /data/data/com.minikano.f50_sms/files/kano_root_shell.sock 2>&1',
      'echo "== 二进制"; ls -l "$BIN" 2>&1',
      'echo "== 执行测试"; HH=$("$BIN" --help 2>&1); RR=$?; echo "$HH" | head -3; echo "rc=$RR"',
      'echo "== 进程"; ps -A 2>/dev/null | grep -i magpie | grep -v grep | head -3',
      'echo "== 配置"',
      'if [ -f "$ENVF" ]; then grep -E "MAGPIE_(ADDR|WEB_ADDR)" "$ENVF"; else echo "  env.sh 不存在：全用程序默认值，网关只绑 127.0.0.1:3425"; fi',
      'PORT=3425',
      'if [ -f "$ENVF" ]; then PORT=$(. "$ENVF" 2>/dev/null; echo "${MAGPIE_ADDR##*:}"); fi',
      'case "$PORT" in ""|*[!0-9]*) PORT=3425 ;; esac',
      'H=$(printf "%04X" "$PORT")',
      'echo "== 监听 $PORT"',
      'netstat -ltn 2>/dev/null | grep -E ":$PORT([^0-9]|$)" | head -3',
      'awk -v h=":$H" \'NR>1 && $2 ~ h"$" {print "  /proc/net/tcp " $2 "  <- local 00000000=所有网卡 / 0100007F=仅本机"}\' /proc/net/tcp 2>/dev/null',
      'CURL=$(command -v curl 2>/dev/null)',
      'echo "== 本机自测"',
      'if [ -n "$CURL" ]; then $CURL -s -m 4 -o /dev/null -w "  127.0.0.1:$PORT -> HTTP %{http_code}\n" "http://127.0.0.1:$PORT/" 2>&1; else echo "  (无 curl，跳过自测)"; fi',
      'LANIP=""',
      'for i in br0 ap0 wlan0 eth0; do A=$($IP -4 -o addr show "$i" 2>/dev/null | awk \'{print $4}\' | cut -d/ -f1 | head -1); if [ -n "$A" ]; then LANIP="$A"; break; fi; done',
      'if [ -z "$LANIP" ]; then LANIP=$($IP -4 -o addr 2>/dev/null | awk \'{print $2 " " $4}\' | grep -vE "^(lo|rmnet|ccmni|wwan|p2p|dummy|tun|ip6tnl)" | awk \'{print $2}\' | cut -d/ -f1 | grep -E "^(192[.]168|10[.]|172[.](1[6-9]|2[0-9]|3[01]))[.]" | head -1); fi',
      'echo "  局域网 IP: ${LANIP:-未取到}"',
      'if [ -n "$LANIP" ] && [ -n "$CURL" ]; then $CURL -s -m 4 -o /dev/null -w "  $LANIP:$PORT -> HTTP %{http_code}\n" "http://$LANIP:$PORT/" 2>&1; fi',
      'echo "== 网页控制台"',
      'W=$(. "$ENVF" 2>/dev/null; echo "$MAGPIE_WEB_ADDR")',
      'WK=$(. "$ENVF" 2>/dev/null; echo "$MAGPIE_WEB_KEY")',
      'if [ -n "$W" ]; then WP=${W##*:}; if [ -n "$CURL" ]; then $CURL -s -m 4 -o /dev/null -w "  ${LANIP:-127.0.0.1}:$WP -> HTTP %{http_code}\n" "http://${LANIP:-127.0.0.1}:$WP/?k=$WK" 2>&1; else echo "  网页端口 $WP（无 curl 无法自测）"; fi; echo "  带 key 的地址: http://${LANIP:-127.0.0.1}:$WP/?k=$WK"; else echo "  未开启：配置页填 0.0.0.0:3430 并重启后才有网页（3425 只有 API）"; fi',
      'echo "== DNS"; cat /etc/resolv.conf 2>/dev/null | head -4; getprop net.dns1; ping -c 1 -W 3 github.com 2>&1 | head -2',
      'echo "== 外网连通"; ping -c 1 -W 3 223.5.5.5 2>&1 | tail -2',
      'echo "== 内存"; head -3 /proc/meminfo',
      'echo "== 存储"; df -h /data 2>/dev/null | tail -2'
    ].join('\n');
  }

  function mpgCmd(args) {
    return head() + '\n' + [
      'if [ ! -x "$BIN" ]; then echo "未安装 magpie 二进制"; exit 51; fi',
      'mpg ' + args + ' 2>&1'
    ].join('\n');
  }

  function guardInstallScript() {
    var block = [
      '# >>> MAGPIE_F50_GUARD',
      '[ -x ' + sq(RUN) + ' ] && /system/bin/sh ' + sq(RUN) + ' >/dev/null 2>&1',
      '# <<< MAGPIE_F50_GUARD'
    ].join('\n');
    return head() + '\n' + [
      'ensure_guard() {',
      '  f="$1"',
      '  if [ ! -f "$f" ]; then printf "#!/system/bin/sh\\n" > "$f"; fi',
      '  awk \'BEGIN{skip=0} /^# >>> MAGPIE_F50_GUARD/{skip=1;next} /^# <<< MAGPIE_F50_GUARD/{skip=0;next} skip==0{print}\' "$f" > "$f.mpg.tmp" 2>/dev/null',
      '  if [ -s "$f.mpg.tmp" ]; then mv -f "$f.mpg.tmp" "$f"; else rm -f "$f.mpg.tmp"; fi',
      '  printf "%s\\n" ' + sq(block.split('\n')[0]) + ' ' + sq(block.split('\n')[1]) + ' ' + sq(block.split('\n')[2]) + ' >> "$f"',
      '  chmod 755 "$f" 2>/dev/null',
      '}',
      'ensure_guard ' + sq(BOOT),
      'ensure_guard ' + sq(SCHED),
      'echo "--- boot ---"; tail -n 6 ' + sq(BOOT),
      'echo "--- schedule ---"; tail -n 6 ' + sq(SCHED)
    ].join('\n');
  }

  function guardRemoveScript() {
    return head() + '\n' + [
      'clean() {',
      '  f="$1"',
      '  [ -f "$f" ] || return 0',
      '  awk \'BEGIN{skip=0} /^# >>> MAGPIE_F50_GUARD/{skip=1;next} /^# <<< MAGPIE_F50_GUARD/{skip=0;next} skip==0{print}\' "$f" > "$f.mpg.tmp" 2>/dev/null',
      '  if [ -s "$f.mpg.tmp" ]; then mv -f "$f.mpg.tmp" "$f"; else rm -f "$f.mpg.tmp"; fi',
      '}',
      'clean ' + sq(BOOT),
      'clean ' + sq(SCHED),
      'echo "已移除开机自启/看护"'
    ].join('\n');
  }

  function uninstallScript() {
    return stopScript(true) + '\n' + [
      'rm -rf "$DIR"',
      'if [ -e "$DIR" ]; then echo "[!] $DIR 仍存在（可能被占用，重启后再试）"; else echo "已删除 $DIR（二进制/配置/日志/pid/运行数据）"; fi',
      'N=0',
      'for f in /data/local/tmp/.mpg_*.sh; do',
      '  [ -e "$f" ] || continue',
      '  [ "$f" = "$0" ] && continue',
      '  rm -f "$f" && N=$((N+1))',
      'done',
      'echo "已清理 /data/local/tmp 临时脚本: $N 个"',
      'for f in "$UPLOADS"/*; do',
      '  [ -f "$f" ] || continue',
      '  SZ=$(stat -c %s "$f" 2>/dev/null || echo 0)',
      '  if [ "$SZ" -gt 20000000 ]; then echo "[i] UFI-TOOLS 上传目录还有大文件（未动，可自行删）: $f $SZ 字节"; fi',
      'done',
      'echo "自启挂钩: 见上一步输出（boot/schedule 两块标记已摘除）"',
      'echo "剩下面板本身: 点「移除插件本体」可把注入代码也从自定义 head 摘掉"',
      'exit 0'
    ].join('\n');
  }

  /* 从 UFI-TOOLS 的自定义 head 里摘掉本插件的标记块，别的东西原样保留 */
  async function readCustomHead() {
    try {
      var res = await fetch('/api/get_custom_head', { headers: { authorization: token() } });
      var j = await res.json();
      return (j && typeof j.text === 'string') ? j.text : '';
    } catch (e) { return ''; }
  }

  async function stripSelfHead() {
    var txt = await readCustomHead();
    var re = /<!--\s*\[KANO_PLUGIN_START\]\s*magpie-f50\.js\s*-->[\s\S]*?<!--\s*\[KANO_PLUGIN_END\]\s*magpie-f50\.js\s*-->/;
    if (!txt) return { ok: false, msg: '读不到自定义 head（接口异常或当前无内容）' };
    if (!re.test(txt)) return { ok: false, msg: '自定义 head 里没有本插件的标记块，可能已经移除过了' };
    var next = txt.replace(re, '').replace(/\n{3,}/g, '\n\n').replace(/\s+$/, '');
    var r = await api('/set_custom_head', { text: next });
    if (r && r.error) return { ok: false, msg: '写回失败: ' + r.error };
    try {
      var back = await readCustomHead();
      if (back.indexOf('KANO_PLUGIN_START] magpie-f50.js') >= 0)
        return { ok: false, msg: '写回后仍能读到标记块，请手动清空自定义 head' };
    } catch (e) {}
    return { ok: true, msg: '已移除插件本体，剩余自定义 head ' + next.length + ' 字节。刷新页面后面板消失。' };
  }

  /* ------------------------------------------------------------------ *
   * UI
   * ------------------------------------------------------------------ */
  var TABS = [
    { id: 'status', name: '状态' },
    { id: 'install', name: '部署' },
    { id: 'config', name: '配置' },
    { id: 'logs', name: '日志' },
    { id: 'boot', name: '自启' }
  ];

  function mount() {
    if (document.getElementById('mpgFab')) return;

    var fab = document.createElement('div');
    fab.id = 'mpgFab';
    fab.innerHTML = '<span class="mpg-dot"></span><span>MAGPIE</span>';
    document.body.appendChild(fab);

    var mask = document.createElement('div');
    mask.id = 'mpgMask';
    mask.innerHTML =
      '<div id="mpgPanel">' +
        '<div class="mpg-head">' +
          '<span class="mpg-title">Magpie · F50</span>' +
          '<span class="mpg-ver">v' + VERSION + '</span>' +
          '<button class="mpg-x" id="mpgClose">✕</button>' +
        '</div>' +
        '<div class="mpg-tabs" id="mpgTabs"></div>' +
        '<div class="mpg-body" id="mpgBody"></div>' +
        '<div id="mpgBusy"><div class="mpg-spin"></div><div class="mpg-bt">处理中…</div></div>' +
      '</div>';
    document.body.appendChild(mask);

    var t = document.createElement('div');
    t.id = 'mpgToast';
    document.body.appendChild(t);

    $('#mpgTabs').innerHTML = TABS.map(function (x) {
      return '<div class="mpg-tab" data-tab="' + x.id + '">' + x.name + '</div>';
    }).join('');

    fab.addEventListener('click', function () { open(); });
    $('#mpgClose').addEventListener('click', function () { close(); });
    mask.addEventListener('click', function (e) { if (e.target === mask) close(); });
    $('#mpgTabs').addEventListener('click', function (e) {
      var el = e.target.closest('.mpg-tab');
      if (!el) return;
      S.tab = el.getAttribute('data-tab');
      render();
    });

    // 首屏状态探测，用于 FAB 指示灯
    setTimeout(function () { probeFab(); }, 1500);
  }

  function open() {
    document.getElementById('mpgMask').classList.add('open');
    render();
  }
  function close() {
    document.getElementById('mpgMask').classList.remove('open');
    // 只停止页面轮询；设备端下载进程继续跑，重新打开部署页会自动续看
    stopTimers();
  }
  function stopTimers() {
    if (S.timer) { clearInterval(S.timer); S.timer = null; }
    if (S.logTimer) { clearInterval(S.logTimer); S.logTimer = null; }
    S.dlWatch = false; // 停止本页对设备端下载的轮询（不影响设备端进程）
  }

  async function probeFab() {
    var r = await rootSh(statusScript(), 20000);
    if (!r.ok) return;
    var st = parseKv(r.out);
    var fab = document.getElementById('mpgFab');
    if (fab) fab.classList.toggle('on', st.STATE === 'RUNNING');
    S.state = st;
    // 还没装二进制时，默认落到「部署」页，省得用户还要自己找
    var panel = document.getElementById('mpgMask');
    if (parseInt(st.BINSZ || '0', 10) <= 0 && S.tab === 'status' &&
        !(panel && panel.classList.contains('open'))) S.tab = 'install';
  }

  function parseKv(text) {
    var o = {};
    String(text || '').split('\n').forEach(function (line) {
      var i = line.indexOf('=');
      if (i > 0) o[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    });
    return o;
  }

  function render() {
    stopTimers();
    $$('.mpg-tab').forEach(function (el) {
      el.classList.toggle('on', el.getAttribute('data-tab') === S.tab);
    });
    var body = document.getElementById('mpgBody');
    if (!body) return;
    var fn = {
      status: viewStatus,
      install: viewInstall,
      config: viewConfig,
      logs: viewLogs,
      boot: viewBoot
    }[S.tab] || viewStatus;
    body.innerHTML = fn();
    body.scrollTop = 0;
    bind(S.tab, body);
  }

  /* ---------------- 状态 ---------------- */
  function viewStatus() {
    return '' +
      '<div class="mpg-card">' +
        '<div class="mpg-row"><span>运行状态</span><b><span class="mpg-badge" id="mpgSt">检测中…</span></b></div>' +
        '<div class="mpg-row"><span>PID / 内存</span><b id="mpgPid" class="mpg-mono">-</b></div>' +
        '<div class="mpg-row"><span>二进制</span><b id="mpgBin" class="mpg-mono">-</b></div>' +
        '<div class="mpg-row"><span id="mpgListenLabel">监听端口</span><b id="mpgListen">-</b></div>' +
        '<div class="mpg-row"><span>绑定</span><b id="mpgBind" class="mpg-mono">-</b></div>' +
        '<div class="mpg-row"><span>网页控制台</span><b id="mpgWeb" class="mpg-mono">-</b></div>' +
      '</div>' +
      '<div class="mpg-actions">' +
        '<button class="mpg-btn" data-act="start">启动</button>' +
        '<button class="mpg-btn ghost" data-act="stop">停止</button>' +
        '<button class="mpg-btn blue" data-act="restart">重启</button>' +
        '<button class="mpg-btn ghost" data-act="copyurl">复制地址</button>' +
        '<button class="mpg-btn ghost" data-act="openweb">打开网页</button>' +
      '</div>' +
      '<div class="mpg-card">' +
        '<div class="mpg-h">诊断</div>' +
        '<pre class="mpg-pre dim" id="mpgDiag">点“运行诊断”查看 root、二进制、端口、DNS、内存。</pre>' +
      '</div>' +
      '<div class="mpg-actions"><button class="mpg-btn ghost" data-act="diag">运行诊断</button></div>' +
      '<div class="mpg-card">' +
        '<div class="mpg-h">怎么用</div>' +
        '<div class="mpg-note">3425 是网关 API 端口，不提供网页。客户端（dsh / Cherry Studio / 任何 OpenAI 兼容客户端）填：<br>' +
        '<span class="mpg-mono" id="mpgBase">http://&lt;F50 局域网 IP&gt;:3425</span><br>' +
        'API Key 填「配置」页里生成的 gateway key。模型名形如 <span class="mpg-mono">deepseek/deepseek-chat</span>。</div>' +
      '</div>';
  }

  async function refreshStatus() {
    var r = await rootSh(statusScript(), 25000);
    var st = parseKv(r.ok ? r.out : '');
    var fab = document.getElementById('mpgFab');
    if (!r.ok) {
      var bad = document.getElementById('mpgSt');
      if (bad) { bad.className = 'mpg-badge err'; bad.textContent = 'root 不可用'; }
      var dg = document.getElementById('mpgDiag');
      if (dg) dg.textContent = r.out || '无法执行 root 命令';
      return;
    }
    S.state = st;
    var run = st.STATE === 'RUNNING';
    if (fab) fab.classList.toggle('on', run);
    var elSt = document.getElementById('mpgSt');
    if (elSt) {
      elSt.className = 'mpg-badge' + (run ? ' run' : '');
      elSt.textContent = run ? '运行中' : '已停止';
    }
    var ip = st.LANIP || (st.IP && st.IP !== '127.0.0.1' ? st.IP : (location.hostname || ''));
    var elPid = document.getElementById('mpgPid');
    if (elPid) elPid.textContent = run ? ('PID ' + st.PID + (st.RSS ? ' · ' + Math.round(parseInt(st.RSS, 10) / 1024) + ' MB' : '')) : '—';
    var elBin = document.getElementById('mpgBin');
    if (elBin) {
      elBin.textContent = parseInt(st.BINSZ || '0', 10) > 0
        ? ((st.VER && st.VER !== 'unknown' ? st.VER + ' · ' : '') + Math.round(parseInt(st.BINSZ, 10) / 1048576 * 10) / 10 + ' MB · ' + (st.BINMT || ''))
        : '未安装';
    }
    var cv = document.getElementById('mpgCurVer');
    if (cv) {
      cv.textContent = parseInt(st.BINSZ || '0', 10) > 0
        ? ((st.VER && st.VER !== 'unknown' ? st.VER + ' · ' : '') + Math.round(parseInt(st.BINSZ, 10) / 1048576 * 10) / 10 + ' MB · ' + (st.BINMT || ''))
        : '未安装';
    }
    var port = st.PORT || '3425';
    var elL = document.getElementById('mpgListen');
    if (elL) elL.textContent = parseInt(st.LISTEN || '0', 10) > 0 ? '已监听' : '未监听';
    var elLL = document.getElementById('mpgListenLabel');
    if (elLL) elLL.textContent = '监听 ' + port;
    var url = 'http://' + (ip || '<F50-IP>') + ':' + port;
    var elBd = document.getElementById('mpgBind');
    if (elBd) {
      elBd.textContent = st.BIND === '0.0.0.0' ? '0.0.0.0（所有网卡）'
        : st.BIND === '127.0.0.1' ? '127.0.0.1（仅本机，局域网访问不到）'
        : (st.BIND && st.BIND !== 'none' ? st.BIND : '未监听');
    }
    var elW = document.getElementById('mpgWeb');
    S.webUrl = '';
    if (elW) {
      if (st.WEBPORT) {
        var wk = st.WEBKEY || st.WEBKEYLOG || '';
        var live = parseInt(st.WEBLISTEN || '0', 10) > 0;
        S.webUrl = 'http://' + (ip || '127.0.0.1') + ':' + st.WEBPORT + (wk ? '/?k=' + encodeURIComponent(wk) : '/');
        elW.textContent = (live ? '' : '[未监听] ') + S.webUrl + (wk ? '' : '  （口令见日志页）');
      } else {
        elW.textContent = '未开启（配置页填 0.0.0.0:3040，或填 off 关闭）';
      }
    }
    var elB = document.getElementById('mpgBase');
    if (elB) elB.textContent = url;
  }

  /* ---------------- 部署 ---------------- */
  function viewInstall() {
    return '' +
      '<div class="mpg-card">' +
        '<div class="mpg-h">版本与更新</div>' +
        '<div class="mpg-row"><span>插件</span><b class="mpg-mono">v' + VERSION + '</b></div>' +
        '<div class="mpg-row"><span>已装 magpie</span><b id="mpgCurVer" class="mpg-mono">—</b></div>' +
        '<div class="mpg-row"><span>最新版本</span><b id="mpgLatest" class="mpg-mono">待检测</b></div>' +
        '<div class="mpg-row"><span>加速器</span><input type="text" id="mpgMirror" value="' + esc(currentMirrorRaw()) + '" placeholder="https://ghfast.top/" spellcheck="false"></div>' +
        '<div class="mpg-row"><span>并发连接</span><input type="text" id="mpgSeg" value="' + esc((function(){try{return localStorage.getItem('mpg_nseg_v1')||'';}catch(e){return '';}})()) + '" placeholder="留空=自动（4~10 段）" spellcheck="false"></div>' +
        '<div class="mpg-note">填 GitHub 下载加速前缀，默认 <span class="mpg-mono">https://ghfast.top/</span>，<b>留空 = 直连 github.com</b>。可填多个（换行或逗号分隔），会先各测速、再取快的分段并发下载，一条挂了自动换下一条。</div>' +
        '<div class="mpg-actions" style="margin-top:8px">' +
          '<button class="mpg-btn" id="mpgUpdBtn" data-act="installLatest" style="display:none">一键更新到最新版</button>' +
          '<button class="mpg-btn ghost" data-act="checkUpdate">检测更新</button>' +
          '<button class="mpg-btn ghost" data-act="netcheck">线路测速</button>' +
        '</div>' +
        '<div class="mpg-prog" id="mpgProg" style="display:none">' +
          '<div class="mpg-steps" id="mpgSteps"></div>' +
          '<div class="mpg-bar"><i id="mpgBar"></i></div>' +
          '<div class="mpg-progtext" id="mpgProgText"></div>' +
          '<div class="mpg-actions" id="mpgCancelWrap" style="margin-top:8px"><button class="mpg-btn ghost" data-act="cancelDl">停止下载</button></div>' +
        '</div>' +
        '<div class="mpg-note">未安装时按钮显示「立即部署」，点一下自动下载最新版并安装；已安装且有新版时显示「一键更新到最新版」。全程按你填的加速器<b>测速择路 + 分段并发</b>下载（约 72 MB），<b>关掉页面也不中断</b>，下完自动校验并落位到同一路径。<br>加速器与并发数会<b>保存到设备</b>（<span class="mpg-mono">/storage/emulated/0/magpie-mirror.conf</span>），换浏览器、换手机连上来都还是同一份；输入框失焦即保存。</div>' +
      '</div>' +
      '<div class="mpg-card">' +
        '<div class="mpg-h">安装位置</div>' +
        '<div class="mpg-row"><span>程序</span><b class="mpg-mono">' + esc(BIN) + '</b></div>' +
        '<div class="mpg-row"><span>数据</span><b class="mpg-mono">' + esc(DIR) + '/home</b></div>' +
        '<div class="mpg-row"><span>日志</span><b class="mpg-mono">' + esc(LOG) + '</b></div>' +
        '<div class="mpg-note">放在 app 私有目录，是因为 UFI-TOOLS 自带的 socat 就在同一目录、可执行（省掉 SELinux 与 /data/local/tmp 的兼容问题）。清除 UFI-TOOLS 数据会一并消失。</div>' +
        '<div class="mpg-actions" style="margin-top:10px">' +
          '<button class="mpg-btn warn" data-act="uninstall">卸载 magpie</button>' +
          '<button class="mpg-btn" data-act="selfremove">移除插件本体</button>' +
        '</div>' +
        '<div class="mpg-note">「卸载 magpie」= 停进程 + 删 ' + esc(DIR) + ' + 摘掉开机自启/看护两块标记 + 清 /data/local/tmp 残留脚本，面板保留可重装。' +
        '「移除插件本体」= 把注入的代码从 UFI-TOOLS 自定义 head 里摘掉，刷新后整个面板消失（其它自定义 head 内容不受影响）。</div>' +
      '</div>' +
      '<pre class="mpg-pre dim" id="mpgOut">就绪。</pre>';
  }

  /* ---------------- 配置 ---------------- */
  function viewConfig() {
    return '' +
      '<div class="mpg-card">' +
        '<div class="mpg-h">网关</div>' +
        '<label class="mpg-lb">监听地址（MAGPIE_ADDR）</label>' +
        '<input type="text" id="mpgAddr" value="' + esc(DEFAULT_ADDR) + '" spellcheck="false">' +
        '<div class="mpg-note">0.0.0.0:3425 = 局域网可访问，必须配 gateway key（「服务」页生成）。只想本机用就填 127.0.0.1:3425。</div>' +
        '<label class="mpg-lb">网页控制台（MAGPIE_WEB_ADDR，可留空）</label>' +
        '<input type="text" id="mpgWebAddr" value="' + DEFAULT_WEB_ADDR + '" placeholder="0.0.0.0:3040 — 留空=默认开；填 off 关闭网页" spellcheck="false">' +
        '<div class="mpg-note">默认就开网页：留空按 <span class="mpg-mono">0.0.0.0:3040</span> 起，填 <span class="mpg-mono">off</span> 只跑 API（3425 是 API 端口，浏览器打开看不到界面）。网页与网关同一进程，多占一点内存。</div>' +
        '<label class="mpg-lb">网页访问口令（MAGPIE_WEB_KEY，可留空）</label>' +
        '<input type="text" id="mpgWebKey" placeholder="留空 = 每次启动随机生成（在日志页看 ?k=）" spellcheck="false">' +
        '<div class="mpg-note">网页<b>必须</b>带 <span class="mpg-mono">/?k=口令</span> 才能进门；直接开 <span class="mpg-mono">http://IP:端口</span> 只会看到一个要你粘贴口令的登录页。<b>留空时每重启一次口令就换一次</b>，插件会自动从日志里抓当前口令拼成完整链接。</div>' +
        '<div class="mpg-actions" style="margin-top:6px"><button class="mpg-btn ghost" data-act="genKey">生成随机口令</button></div>' +
        '<div class="mpg-check"><input type="checkbox" id="mpgNoAcc"><label for="mpgNoAcc">关闭账号发现（MAGPIE_NO_ACCOUNTS=1；默认关闭开关即开启发现）</label></div>' +
        '<div class="mpg-check"><input type="checkbox" id="mpgNoTrack" checked><label for="mpgNoTrack">关闭匿名统计（DO_NOT_TRACK=1）</label></div>' +
        '<div class="mpg-check"><input type="checkbox" id="mpgDebug"><label for="mpgDebug">调试日志（MAGPIE_DEBUG=1）</label></div>' +
        '<label class="mpg-lb">附加环境变量（每行一条，例如 <span class="mpg-mono">export MAGPIE_ALLOW_IPS=192.168.0.0/16</span>）</label>' +
        '<textarea id="mpgExtra" spellcheck="false" placeholder="export MAGPIE_ALLOW_IPS=192.168.0.0/16"></textarea>' +
        '<div class="mpg-actions" style="margin-top:10px">' +
          '<button class="mpg-btn" data-act="saveEnv">保存配置</button>' +
          '<button class="mpg-btn ghost" data-act="reloadEnv">重新读取</button>' +
        '</div>' +
      '</div>' +
      '<div class="mpg-card">' +
        '<div class="mpg-h">网关口令（gateway key）</div>' +
        '<div class="mpg-actions">' +
          '<button class="mpg-btn" data-act="keyAdd">生成新 key</button>' +
          '<button class="mpg-btn ghost" data-act="keyList">列出现有</button>' +
        '</div>' +
        '<div class="mpg-note">对外监听（0.0.0.0）时必须至少有一个启用的 key，否则客户端一律 403。key 只显示一次。网页控制台里也能管理。</div>' +
        '<pre class="mpg-pre dim" id="mpgKeyOut">未操作。</pre>' +
      '</div>' +
      '<pre class="mpg-pre dim" id="mpgOut">配置保存在 ' + esc(ENVF) + '</pre>';
  }

  async function loadEnvIntoForm() {
    var r = await rootSh(readEnvScript(), 25000);
    var txt = r.ok ? r.out : '';
    var out = document.getElementById('mpgOut');
    if (!txt || txt.indexOf('__NONE__') >= 0) {
      if (out) out.textContent = '还没有配置文件，保存一次即可生成默认配置。';
      return;
    }
    var addr = (txt.match(/MAGPIE_ADDR='([^']*)'/) || [])[1];
    var webAddr = (txt.match(/MAGPIE_WEB_ADDR='([^']*)'/) || [])[1];
    var noAcc = /MAGPIE_NO_ACCOUNTS='?1'?/.test(txt);
    var noTrack = /DO_NOT_TRACK='?1'?/.test(txt);
    var dbg = /MAGPIE_DEBUG="?1"?/.test(txt);
    if (addr) { var a = document.getElementById('mpgAddr'); if (a) a.value = addr; }
    var wa = document.getElementById('mpgWebAddr'); if (wa) wa.value = webAddr || '';
    var wkEl = document.getElementById('mpgWebKey');
    if (wkEl) wkEl.value = (txt.match(/MAGPIE_WEB_KEY='([^']*)'/) || [])[1] || '';
    var c1 = document.getElementById('mpgNoAcc'); if (c1) c1.checked = noAcc;
    var c2 = document.getElementById('mpgNoTrack'); if (c2) c2.checked = noTrack;
    var c3 = document.getElementById('mpgDebug'); if (c3) c3.checked = dbg;
    var extra = txt.split('\n').filter(function (l) {
      return l.trim() && !MANAGED_RE.test(l.trim()) && !/^\s*#/.test(l);
    }).join('\n');
    var ex = document.getElementById('mpgExtra'); if (ex) ex.value = extra;
    if (out) out.textContent = txt.trim() || '（空）';
  }

  /* ---------------- 服务 ---------------- */
  function viewLogs() {
    return '' +
      '<div class="mpg-actions">' +
        '<button class="mpg-btn" data-act="logRefresh">刷新</button>' +
        '<button class="mpg-btn ghost" data-act="logAuto">自动刷新：关</button>' +
        '<button class="mpg-btn warn" data-act="logClear">清空</button>' +
      '</div>' +
      '<pre class="mpg-pre" id="mpgLog">读取中…</pre>';
  }

  async function refreshLog() {
    var r = await rootSh(head() + '\n' + 'if [ -f "$LOG" ]; then tail -n 160 "$LOG"; else echo "（还没有日志）"; fi', 25000);
    var el = document.getElementById('mpgLog');
    if (el) el.textContent = r.out || '（空）';
  }

  /* ---------------- 自启 ---------------- */
  function viewBoot() {
    return '' +
      '<div class="mpg-card">' +
        '<div class="mpg-h">开机自启 + 30 秒看护</div>' +
        '<div class="mpg-note">UFI-TOOLS 会在开机时执行 <span class="mpg-mono">' + esc(BOOT) + '</span>，之后每 30 秒执行 <span class="mpg-mono">' + esc(SCHED) + '</span>。插件往这两个脚本里各写一段带标记的代码，调用 <span class="mpg-mono">run.sh</span>；run.sh 自己是幂等的（进程活着就直接退出），所以每 30 秒巡检不会重复拉起。</div>' +
        '<div class="mpg-actions" style="margin-top:10px">' +
          '<button class="mpg-btn" data-act="guardOn">安装自启/看护</button>' +
          '<button class="mpg-btn ghost" data-act="guardOff">移除自启/看护</button>' +
          '<button class="mpg-btn ghost" data-act="guardShow">查看两个脚本</button>' +
        '</div>' +
        '<pre class="mpg-pre dim" id="mpgBootOut">未操作。</pre>' +
      '</div>' +
      '<div class="mpg-card">' +
        '<div class="mpg-h">为什么需要看护</div>' +
        '<div class="mpg-note">原厂 Android 没有 systemd，也没有 magpie daemon 能用的 launchd/systemd；应用被杀、内存回收后进程会消失。UFI-TOOLS 的定时脚本是设备上唯一稳定可用的“cron”，30 秒一次足够把 magpie 拉回来。</div>' +
      '</div>';
  }

  /* ------------------------------------------------------------------ *
   * 事件绑定
   * ------------------------------------------------------------------ */
  function bind(tab, body) {
    var handler = async function (act, el, ev) {
      switch (act) {
        /* 状态 */
        case 'start': task('启动 magpie…', async function () {
          var r = await rootSh(startScript(), 95000);
          toast(r.ok ? '已启动' : ('启动失败\n' + r.out), r.ok ? 'ok' : 'err');
          await refreshStatus();
        }); break;
        case 'stop': task('停止 magpie…', async function () {
          var r = await rootSh(stopScript(), 60000);
          toast(r.ok ? '已停止' : ('停止失败\n' + r.out), r.ok ? 'ok' : 'err');
          await refreshStatus();
        }); break;
        case 'restart': task('重启 magpie…', async function () {
          await rootSh(stopScript(), 60000);
          var r = await rootSh(startScript(), 95000);
          toast(r.ok ? '已重启' : ('重启失败\n' + r.out), r.ok ? 'ok' : 'err');
          await refreshStatus();
        }); break;
        case 'openweb': {
          if (!S.webUrl) return toast('先在配置页填网页端口并保存、重启', 'err');
          var w = window.open(S.webUrl, '_blank');
          if (!w) toast('浏览器拦了弹窗，手动打开：' + S.webUrl, 'err');
          break;
        }
        case 'copyurl': {
          var st = S.state || {};
          var ip = st.LANIP || (st.IP && st.IP !== '127.0.0.1' ? st.IP : (location.hostname || ''));
          var url = 'http://' + ip + ':' + (st.PORT || '3425');
          try { await navigator.clipboard.writeText(url); toast('已复制 ' + url, 'ok'); }
          catch (e) { toast(url); }
          break;
        }
        case 'diag': task('诊断中…', async function () {
          var r = await rootSh(diagScript(), 40000);
          var dg = document.getElementById('mpgDiag');
          if (dg) { dg.className = 'mpg-pre'; dg.textContent = r.out || '（无输出）'; }
        }); break;

        /* 部署 */
        case 'checkUpdate': task('检测更新…', async function () {
          var r = await checkUpdate(false);
          if (r && r.busy) toast('正在检测中，请稍候…', 'err');
        }); break;
        case 'netcheck': await inlineTask(el, '测速中…', async function () {
          saveMirrorCfg(true);
          var o = document.getElementById('mpgOut');
          var tag = S.latest || DEFAULT_TAG;
          var urls = mirrorFromUi().map(function (m) { return m + assetUrl(tag); });
          var r = await rootSh(netCheckScript(urls), 90000);
          if (o) { o.className = 'mpg-pre'; o.textContent = r.ok ? (r.out || '（无输出）') : ('测速失败：' + r.out); }
          toast(r.ok ? '测速完成（见下方输出）' : '测速失败', r.ok ? 'ok' : 'err');
        }); break;
        case 'installLatest': await inlineTask(el, '更新中…', async function () {
          saveMirrorCfg(true);
          if (S.dlActive) { showProgress(true); return toast('正在更新中，请等它跑完…', 'err'); }
          var o = document.getElementById('mpgOut');
          showProgress(true);
          renderProgress({ STEP: 'version', GOT: '0', TOTAL: '0', MSG: '查询最新版本' }, 0);
          var info = await checkUpdate(true);
          if (info && info.busy) { for (var w = 0; w < 15 && S.updLoading; w++) await sleep(200); }
          var tag = S.latest || (info && info.latest) || DEFAULT_TAG;
          var cur = S.curVer || (info && info.cur) || '';
          if (o) o.textContent = '最新版本 ' + tag + (cur ? '（当前 ' + cur + '）' : '') + '，开始下载…';
          try {
            var f = await downloadInstall(assetUrl(tag), o, mirrorFromUi());
            await refreshAfterInstall(f);
            toast('已安装 ' + ((f && f.VER) || tag), 'ok');
          } catch (e) {
            if (o) { o.className = 'mpg-pre'; o.textContent = '更新失败：' + e.message; }
            renderProgress({ STEP: 'error', MSG: e.message }, 0);
            toast('更新失败', 'err');
          }
        }); break;
        case 'cancelDl': {
          if (!(await ask('停止当前下载？已下载的部分会被清除（不留残留），下次重新开始。'))) return;
          S.dlWatch = false; S.dlActive = false;
          await rootSh(dlCleanScript(), 20000);
          renderProgress({ STEP: 'error', MSG: '已停止下载，已清除已下载部分' }, 0);
          var o0 = document.getElementById('mpgOut');
          if (o0) { o0.className = 'mpg-pre dim'; o0.textContent = '已停止下载并清理临时文件。'; }
          toast('已停止并清理', 'ok');
          break;
        }
        case 'uninstall': {
          if (!(await ask('停进程，删掉 ' + DIR + '（二进制/配置/日志/pid/运行数据），摘掉开机自启与看护两块标记，并清理临时脚本？面板本身和手机 Download 里的原始二进制会保留。'))) return;
          task('卸载中…', async function () {
            await rootSh(guardRemoveScript(), 30000);
            var r = await rootSh(uninstallScript(), 60000);
            var o = document.getElementById('mpgOut');
            if (o) o.textContent = r.out || '';
            toast(r.ok ? '已卸载；想连面板一起去掉就点「移除插件本体」' : '卸载有问题，看下方输出', r.ok ? 'ok' : 'err');
            S.curVer = ''; S.hasUpdate = false;
            showProgress(false);
            await refreshStatus();
            applyUpdateUi();
          });
          break;
        }
        case 'selfremove': {
          if (!(await ask('把本插件从 UFI-TOOLS 的自定义 head 里摘掉？之后要重新粘贴才能再用，设备上已装的 magpie 不受影响。'))) return;
          task('移除插件本体…', async function () {
            var r = await stripSelfHead();
            var o = document.getElementById('mpgOut');
            if (o) o.textContent = r.msg;
            toast(r.msg, r.ok ? 'ok' : 'err');
          });
          break;
        }

        /* 配置 */
        case 'genKey': {
          var el = document.getElementById('mpgWebKey');
          if (el) el.value = newWebKey();
          toast('已生成，记得点「保存配置」', 'ok');
          break;
        }
        case 'saveEnv': task('保存配置…', async function () {
          var cfg = {
            addr: (document.getElementById('mpgAddr').value || DEFAULT_ADDR).trim(),
            webAddr: (document.getElementById('mpgWebAddr').value || '').trim() || DEFAULT_WEB_ADDR,
            webKey: (function () {
              var el = document.getElementById('mpgWebKey');
              return ((el && el.value) || '').trim();
            })(),
            noAccounts: document.getElementById('mpgNoAcc').checked,
            noTrack: document.getElementById('mpgNoTrack').checked,
            debug: document.getElementById('mpgDebug').checked,
            extra: document.getElementById('mpgExtra').value || ''
          };
          var r = await rootSh(envScript(cfg), 30000);
          var o = document.getElementById('mpgOut');
          if (o) { o.className = 'mpg-pre'; o.textContent = r.ok ? r.out : (r.out || '保存失败'); }
          toast(r.ok ? '配置已保存（重启后生效）' : '保存失败', r.ok ? 'ok' : 'err');
          await buildRunQuiet();
        }); break;
        case 'reloadEnv': task('读取配置…', loadEnvIntoForm); break;

        /* 服务 */
        case 'keyAdd': task('生成 gateway key…', async function () {
          var name = 'f50-' + Math.random().toString(36).slice(2, 6);
          var r = await rootSh(mpgCmd('gateway-key add ' + sq(name)), 60000);
          var o = document.getElementById('mpgKeyOut');
          if (o) { o.className = 'mpg-pre'; o.textContent = r.ok ? r.out : (r.out || '失败'); }
          toast(r.ok ? '已生成，立即复制' : '生成失败', r.ok ? 'ok' : 'err');
        }); break;
        case 'keyList': task('读取 key 列表…', async function () {
          var r = await rootSh(mpgCmd('gateway-key list'), 60000);
          var o = document.getElementById('mpgKeyOut');
          if (o) { o.className = 'mpg-pre'; o.textContent = r.out || '（空）'; }
        }); break;

        /* 日志 */
        case 'logRefresh': task('读取日志…', refreshLog); break;
        case 'logAuto': {
          if (S.logTimer) {
            clearInterval(S.logTimer); S.logTimer = null;
            el.textContent = '自动刷新：关';
          } else {
            refreshLog();
            S.logTimer = setInterval(refreshLog, 4000);
            el.textContent = '自动刷新：开';
          }
          break;
        }
        case 'logClear': {
          if (!(await ask('清空 magpie.log？'))) return;
          task('清空日志…', async function () {
            await rootSh(head() + '\n: > "$LOG"; echo "已清空"', 25000);
            await refreshLog();
          });
          break;
        }

        /* 自启 */
        case 'guardOn': task('写入自启…', async function () {
          var b = await rootSh(buildRunScript(), 30000);
          if (!b.ok) throw new Error('生成 run.sh 失败\n' + b.out);
          var r = await rootSh(guardInstallScript(), 40000);
          var o = document.getElementById('mpgBootOut');
          if (o) { o.className = 'mpg-pre'; o.textContent = r.out || ''; }
          toast(r.ok ? '自启已安装' : '失败', r.ok ? 'ok' : 'err');
        }); break;
        case 'guardOff': task('移除自启…', async function () {
          var r = await rootSh(guardRemoveScript(), 30000);
          var o = document.getElementById('mpgBootOut');
          if (o) { o.className = 'mpg-pre'; o.textContent = r.out || ''; }
          toast('已移除', 'ok');
        }); break;
        case 'guardShow': task('读取脚本…', async function () {
          var r = await rootSh(head() + '\nfor f in ' + sq(BOOT) + ' ' + sq(SCHED) + '; do echo "===== $f"; grep -n "MAGPIE_F50" "$f" 2>/dev/null || echo "(无 magpie 挂钩)"; done; echo; echo "===== run.sh"; head -20 "$RUN" 2>/dev/null || echo "(未生成)"', 30000);
          var o = document.getElementById('mpgBootOut');
          if (o) { o.className = 'mpg-pre'; o.textContent = r.out || '（空）'; }
        }); break;
      }
    };

    body.onclick = function (e) {
      var el = e.target.closest('[data-act]');
      if (!el) return;
      e.preventDefault();
      Promise.resolve(handler(el.getAttribute('data-act'), el, e)).catch(function (err) {
        toast('出错: ' + (err && err.message ? err.message : err), 'err');
      });
    };

    if (tab === 'status') {
      refreshStatus();
      S.timer = setInterval(refreshStatus, 5000);
    }
    if (tab === 'install') {
      /* 先查设备状态，再据「是否已装」决定按钮文案（立即部署 / 一键更新 / 隐藏） */
      refreshStatus().then(function () { applyUpdateUi(); })['catch'](function () { applyUpdateUi(); });
      /* 先用缓存回填，绝不把「检测中…」永久留在页面上 */
      applyUpdateUi();
      /* 从设备读回加速器/并发配置（换浏览器不丢），读完回填并挂上失焦保存 */
      loadMirrorCfg().then(function () {
        applyUpdateUi();
        var emi = document.getElementById('mpgMirror');
        if (emi) emi.onblur = function () { saveMirrorCfg(true); };
        var esg = document.getElementById('mpgSeg');
        if (esg) esg.onblur = function () { saveMirrorCfg(true); };
      })['catch'](function () {});
      /* 若有设备端下载正在跑（或刚跑完），自动接上进度显示 */
      resumeDownload()['catch'](function () {});
      var stale = !S.updChecked || Date.now() - S.updChecked > 600000;
      if (stale && !S.updLoading) {
        checkUpdate(true).then(function (r) {
          if (r && r.has) toast('发现新版本 ' + r.latest + '（当前 ' + (r.cur || '未安装') + '），可点「一键更新到最新版」', 'ok');
        })['catch'](function () { applyUpdateUi(); });
      }
    }
    if (tab === 'config') {
      loadEnvIntoForm();
    }
    if (tab === 'logs') {
      refreshLog();
    }
  }

  async function buildRunQuiet() {
    try {
      await rootSh(buildRunScript(), 30000);
      return true;
    } catch (e) { return false; }
  }

  /* ------------------------------------------------------------------ *
   * 启动
   * ------------------------------------------------------------------ */
  function boot() {
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', boot, { once: true });
      return;
    }
    mount();
  }
  boot();
})();
</script>
<!-- [KANO_PLUGIN_END] magpie-f50.js -->
