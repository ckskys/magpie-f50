# magpie × 中兴 F50（UFI-TOOLS 插件）

把 [magpie](https://github.com/yetone/magpie) 的 Android / arm64 网关版装进中兴 F50 随身 WiFi 的原厂系统，用一个网页面板管理部署、配置、启动、日志与开机自启。全部通过 UFI-TOOLS 的 root shell 落地，不刷机、不动系统分区。

## 项目简介

- **面板部署**：自动解析 magpie 最新 release，多镜像测速择优、分段并发下载；下载在设备端后台执行，关掉页面也不中断，完成后自动校验并落位。
- **配置与启停**：在面板里生成 `env.sh` 并启动 `magpie serve`，默认 API 监听 `0.0.0.0:3425`、网页控制台 `0.0.0.0:3040`。
- **状态与日志**：版本号、进程、监听端口、带口令的网页链接、日志实时回显。
- **开机自启**：借 UFI-TOOLS 的 boot / schedule 钩子做约 30 秒一次的看护，进程被杀后自动拉起。
- **一键卸载**：停进程、删目录、摘钩子、移除插件本体，互不牵连。

## 组成

| 文件 | 说明 |
| --- | --- |
| `magpie-f50.js` | 插件本体（HTML 片段），粘贴到 UFI-TOOLS 的 custom_head 即可 |
| `install-plugin.mjs` | 可选，命令行方式写入插件 |
| `docs/USAGE.md` | 完整使用文档：部署流程、下载加速、配置、排错、卸载 |

## 前提

- 中兴 F50，运行 UFI-TOOLS 固件，并开启「高级功能」以提供 root shell。
- 设备为 Android arm64。magpie 二进制取自 yetone/magpie 官方 release（`magpie-cli-android-arm64`），不随本仓库分发。
