# magpie × 中兴 F50（UFI-TOOLS 插件）

把 [magpie](https://github.com/yetone/magpie) 的 Android/arm64 网关版装进 F50 的原厂系统，
用一个网页面板管部署、配置、启动、日志、开机自启。全部通过 UFI-TOOLS 的 root shell 落地，
不刷机、不动系统分区。

## 文件

| 文件 | 说明 |
| --- | --- |
| `magpie-f50.js` | 插件本体（HTML 片段）。约 102 KB（104,816 字节），粘贴到 UFI-TOOLS 的 custom_head 即可 |
| `install-plugin.mjs` | 可选：命令行写入插件（省得手动粘贴） |
| `../magpie-cli-android-arm64` | 官方 release 资产（约 70 MB，`PT_INTERP=/system/bin/linker64`）。**不在本项目目录内**，按下面「二进制从哪来」自己下 |
| `../magpie-android-arm64` | 早期自编版离线备份。**同样不在项目目录内**（迁移时未随附），需要时按下面命令重编 |

## 二进制从哪来

**优先用官方资产**（仓库确实提供，命名就是 `magpie-cli-android-arm64`）：

```bash
# 查最新 tag（跟随 releases/latest 的跳转，不用 API、不受限流）
TAG=$(curl -sSI https://github.com/yetone/magpie/releases/latest | grep -i '^location:' | sed 's#.*/tag/##' | tr -d '
')
echo "$TAG"          # 例如 v0.1.3584
curl -L -o magpie-cli-android-arm64 \
  https://github.com/yetone/magpie/releases/download/$TAG/magpie-cli-android-arm64
curl -L https://github.com/yetone/magpie/releases/download/$TAG/SHA256SUMS | grep android-arm64
sha256sum magpie-cli-android-arm64
```

> 插件里**不需要**手动做这一步：面板会自己解析最新 tag 并下载。这里只是手工核对/离线备份用。

官方 CLI 资产的构建参数（`go version -m` 可读）：`-tags=nogui`、`CGO_ENABLED=0`、
`GOOS=android`、`GOARCH=arm64`。`nogui` 只砍掉 GTK/Wails 桌面窗口，网关、CLI 保留。

要自己重编（版本可以跟得比 release 更紧）：

```bash
git clone https://github.com/yetone/magpie && cd magpie
CGO_ENABLED=0 GOOS=android GOARCH=arm64 go build -tags nogui -trimpath -o magpie-cli-android-arm64 ./cmd/magpie
```

注意别拿成 `magpie-linux-arm64` —— 那是 GUI 版，依赖 libwebkit2gtk-4.1 / libgtk-3，Android 上起不来。

## 一、装插件

**方式 A（推荐，页面粘贴）**

1. 浏览器进 UFI-TOOLS 后台（`http://<F50-IP>`）。
2. 找到「插件 / 自定义头部 / 自定义代码」输入框（`/api/set_custom_head` 对应的那个设置项）。
3. 用文本编辑器打开 `magpie-f50.js`，**全文**粘进去，保存。
4. 刷新页面，右下角出现 `MAGPIE` 悬浮球，圆点是灰色（未运行）。

**方式 B（命令行）**

```bash
node install-plugin.mjs http://192.168.0.1 你的后台口令
# 成功会打印：✔ 已写入，刷新页面后右下角出现 MAGPIE 悬浮球
```

脚本会先读一次现有 custom_head，再追加写入，最后回读校验。签名算法复刻自
`app/frontEnd/public/script/requests.js`；若服务端报签名错误，改用方式 A。

> 插件只注入前端，本身不占资源。整段以 `<!-- [KANO_PLUGIN_START] magpie-f50.js -->` 开头、
> `<!-- [KANO_PLUGIN_END] magpie-f50.js -->` 结尾，卸载时把这一段整体删掉保存即可。

## 二、把二进制放进手机

**只有一个入口：面板「部署」页的自动下载。** 没安装时按钮显示「立即部署（自动下载最新版）」，
已装且有新版时显示「一键更新到最新版」——两者是同一套逻辑：

1. 解析最新 release tag：**直连 `releases/latest` 的 `Location` 头** → 失败则走 **jsDelivr 版本接口**（国内可达，主力）→ 再兜底 GitHub API；
2. 对你在「加速器」框里填的地址（默认 `https://ghfast.top/`）各拉 512 KB 测速，只留最快的几条；
3. 按大小切 4–10 段（每段约 3 MB；单线路最多 6 段，避免同一镜像并发过多被 429），分散到多条线路**并行**下载，段内各自断点续传；
4. 全段尺寸严格校验通过 → 拼接 → `chmod 755` → 跑 `--help` 自检回报真实退出码 → `mv` 落位。

约 72 MB，4G 下几十秒到几分钟；**下载在设备端后台跑（`setsid` 脱离前台），关掉页面也不中断**，
下完自动校验并落位到同一路径。下载/测速/校验全过程在面板上看得到步骤条与进度条。

装好后落在 `/data/data/com.minikano.f50_sms/files/magpie/magpie`。
放这里的理由：同目录就是 UFI-TOOLS 自带的 socat，已证明可执行，绕开 `/data/local/tmp`
（`shell:shell 0771`）和 SELinux 对 app 私有目录的 exec 限制。

### 装在哪

| 东西 | 路径 |
| --- | --- |
| 程序 | `/data/data/com.minikano.f50_sms/files/magpie/magpie` |
| 版本缓存 | 同目录 `.ver`（首次探测后写入，二进制换了会自动重算） |
| 配置 | 同目录 `env.sh` |
| 启动脚本 | 同目录 `run.sh` |
| 日志 | 同目录 `magpie.log` |
| pid | 同目录 `magpie.pid` |
| 运行数据 | 同目录 `home/`（HOME / XDG_* / TMPDIR 全指到这里） |
| 加速器配置 | `/storage/emulated/0/magpie-mirror.conf`（失败时退到同目录 `magpie-mirror.conf`） |

下载过程中临时文件放在同目录：`magpie.dl`（拼好的成品）、`dl.parts/`（分段）、`dl.whole`（整包兜底）、
`dl.state`（进度状态）、`dl.sig`（目标标记）、`dl.best`/`dl.fast`（测速结果）、`dl.hdr.*`（探测响应头）。
**成功、失败、超时、点「停止下载」四种收尾都会清掉这些临时文件，只保留已装好的二进制和 `dl.state`（供界面显示结果），不留残留。**

### 怎么更新（面板一键）

面板「部署」页顶部就是版本区：

- **已装 magpie** —— 当前二进制版本（读 buildinfo）。
- **最新版本** —— 打开部署页时自动查询一次（10 分钟内不重复查）。显示 `← 有新版`
  时，下面出现高亮的「一键更新到最新版」按钮；点它＝查最新 tag → 测速选路 → 分段并发下载 → 落位。
  **没安装时该按钮显示「立即部署（自动下载最新版）」**；已是最新时按钮自动隐藏。
  切换页面再回来会立刻显示**上次查到的结果**（`待检测` / `检测中…` / `未获取（点「检测更新」重试）`
  / `vX（已是最新）` / `vX ← 有新版`），不会再一直卡在「检测中…」。
- **安装/更新完成后**，界面上的「已装 magpie / 最新版本 / 按钮」会**立即刷新成新的真实状态**
  （不再残留旧版本号和「← 有新版」）。
- **检测更新** —— 手动再查一次，浮动提示告诉你「发现新版本 vX」或「已是最新」。
  查询中重复点击会提示「正在检测中，请稍候…」，不会叠加请求；失败/超时会明确显示
  `未获取（点「检测更新」重试）`，最多等约 24 秒（`Location` 6 秒 + jsDelivr 10 秒 + GitHub API 8 秒）。

### 一键更新：步骤条 + 进度条（关掉页面也不中断）

点「一键更新到最新版」或「立即部署」后，版本卡下方出现一块进度面板：

```
① 获取版本 → ② 下载 → ③ 校验落位 → ④ 完成      ← 当前步骤高亮
[███████████░░░░░░░░░░░░]  39%
29.0 / 87.1 MB · 33% · 762 KB/s · 剩余 1分18秒 · 候选 2 条 · 6 段并发（1 条线路）
```

- **步骤**：获取版本 →（测速选路）→ 下载 → 校验落位 → 完成，当前那一步高亮，出错那一步标红。
- **百分比 / 速度 / 剩余时间 / 当前线路 / 并发段数**：全部实时显示（用 `TOTAL` 与已下载字节算）。
- **停止下载**：只在下载真正进行中（测速/下载/校验）才显示；完成或出错后自动隐藏。
  点它会终止下载并**清除已下载的临时分片**（`magpie.dl`、`dl.parts/`、`dl.state` 等），
  不留残留（不保留续传，下次重新开始）。

**关掉页面 / 刷新浏览器不会中断下载。** 下载与落位是设备端一个独立脚本
（`$DIR/dl.sh`，`setsid` 脱离前台）在做，页面只是读状态文件 `$DIR/dl.state`：

- 关掉面板后下载继续跑，下完自动 `chmod +x` 校验并 `mv` 落位，不需要页面在场；
- 重新打开部署页会自动**接上**正在跑的下载，继续显示进度；已完成则显示「✓ 已完成」。

### 下载加速：测速择优 + 分段并发（v1.4.0）

为什么以前慢：单连接常被 GitHub/CDN **按连接限速**（约 350–600 KB/s）。实测——同一镜像开 4 连接 ≈ 4 倍速；
跨 4 个镜像开 8 连接 ≈ 5–6 倍速（16 MB 仅 7 秒）；但同一镜像开到 8 连接会被 **429 限流**。
所以正确做法是「**多镜像分散 + 多连接分段**」，而不是死磕单条线路。

### 加速器地址：自己填，默认 ghfast.top

「版本与更新」卡有一行 **加速器** 输入框（`id="mpgMirror"`）：

- 默认值 `https://ghfast.top/`，直接留默认即可；清空 = 走**直连** GitHub（国内通常很慢）。
- 可以填**多个**，用空格 / 逗号 / 分号 / 换行分隔，例如：
  `https://ghfast.top/ https://gh-proxy.com/ https://gh-proxy.org/`
  填多条时下载前会先测速，自动挑最快的几条并行分段，慢的/死的自动剔除。
- 前缀写法是 `加速域名/` 直接拼在真正的 GitHub 地址前面（无需再写 `https://github.com`）。
- **保存到设备**（v1.6.2 起）：点安装/更新时、或输入框失焦时，会自动写进 F50 的 `/storage/emulated/0/magpie-mirror.conf`；每次进部署页再从设备读回填进输入框。所以**换浏览器、换手机、换电脑连上来都还是同一份**。
  文件内容就两行，用文件管理器就能改：

  ```
  mirrors=https://ghproxy.icu/ https://gh.nxnow.top/ https://gh.sixyin.com/
  nseg=6
  ```

  主路径不可写时自动退到 `/data/data/com.minikano.f50_sms/files/magpie/magpie-mirror.conf`（会跟着「卸载 magpie」被删）。
  `localStorage`（键 `mpg_mirror_v1`）仍会写一份做秒开回显，但它只是缓存——**换浏览器丢的是它，不是设备上那份**。

紧接着还有一行 **并发连接** 输入框（`id="mpgSeg"`，v1.6.0 新增）：

- **留空 = 自动**：按文件大小和可用线路数自动决定段数（4–10 段，单线路最多 6 段）。
- **填 1 = 单连接**（最省带宽、最不容易被 429，但最慢）；填 4–6 是稳妥的加速档；最多 10。
- 同样保存到设备（`magpie-mirror.conf` 的 `nseg=` 行），换浏览器也在；`localStorage`（键 `mpg_nseg_v1`）仅作缓存。网络差或被限流时，先把并发调小反而更快。
- 常见可用加速前缀（随时会失效，自己测）：`ghfast.top`、`gh-proxy.com`、`gh-proxy.org`、`ghproxy.imciel.com`；
  不确定就先点「线路测速」看哪个快再用。

> 只填一个地址也能用，但单线路会被按连接限速（约 350–600 KB/s）；想快就填 2–4 个不同的加速域名。

### 进度行每个字段什么意思（v1.6.1）

```
29.0 / 87.1 MB · 33% · 762 KB/s · 剩余 1分18秒 · 候选 2 条 · 6 段并发（1 条线路）
```

| 字段 | 含义 |
| --- | --- |
| `29.0 / 87.1 MB` | 已下载字节 / 包体总大小（`TOTAL` 从响应的 `Content-Range` 头读，不是估算） |
| `33%` | 进度百分比，和进度条宽度同源 |
| `762 KB/s` | 所有分段加起来的合成速度（每 1.5 秒采样，`0.6×新 + 0.4×旧` 平滑） |
| `剩余 1分18秒` | 按当前速度估的剩余时间；速度低于 1 KB/s 时不显示 |
| `候选 2 条` | 你「加速器」框里一共填了几条候选（分段模式下不再出现误导的 `线路 0/2`） |
| `6 段并发（1 条线路）` | 切成 6 段同时下，但测速后只有 1 条线路合格，6 段全压在这条上 |
| `线路 2/3 · 域名` | 仅单连接回退模式：正在跑候选里的第 2 条（共 3 条），以及它的域名 |

> 只显示 `6 段并发（1 条线路）` 就说明问题在候选太少：多加几条加速器，让「条线路」变成 3、4，速度才会真叠上去。
> 单线路上并发开太大容易被 429，此时把「并发连接」调到 3–4 反而更快。

### 可用加速器（2026-11-16 实测，仅供参照）

同一时刻、同一台机器、对 `v0.1.4293` 资产各拉 512 KB 切片：

| 加速前缀 | 切片速度 | 稳定性 |
| --- | --- | --- |
| `https://ghproxy.icu/` | 246–279 KB/s | 两个区间都返回完整 524288 B，稳 |
| `https://gh.nxnow.top/` | 233–245 KB/s | 稳 |
| `https://gh.sixyin.com/` | 232–235 KB/s | 稳 |
| `https://gh.noki.icu/` | 201–214 KB/s | 稳 |
| `https://ghproxy.xyz/` | 81–97 KB/s | 稳但慢 |
| `https://ghfast.top/` | 5–23 KB/s 波动 | **短读严重**（只吐几万字节），仅作兜底 |
| `https://ghproxy.it/` | 57 KB/s，偶发连不上 | 不稳 |
| `https://ghproxy.net/` | 8 KB/s，只返回 12 万字节 | **别用**（短读，分段会一直重试） |

已测且当前不可用（000/404/429/410）：`gh-proxy.com`、`gh-proxy.org`、`ghproxy.imciel.com`、`ghproxy.cfd`、
`github.moeyy.xyz`、`hub.gitmirror.com`、`gh.llkk.cc`、`ghproxy.cc`、`cf.ghproxy.cc`、`ghps.cc`、`gh.302.cm`、
`gh.ddlc.top`、`ghproxy.top`、`gh-proxy.net`、`gitproxy.click` 等。

> 这类免费反代存活期很短，隔几天就会换一批。**不要照抄当固定值**：先点「线路测速」，谁快填谁。

- **① 测速选路**：下载前对每条候选镜像各拉 512 KB 实测，按速度排序，只留最快的若干条（最多 4 条）可用线路，慢的/死的自动剔除。
  候选池**就是你在「加速器」框里填的地址**（默认 `https://ghfast.top/`），内置镜像列表已全部移除。
- **② 分段并发**：文件按大小切 4–10 段（每段约 3 MB），各段分散到多条线路并行下载（段首错峰 0.3 秒，避免瞬时挤爆同一镜像），段内各自断点续传。
  每段先下到独立临时文件，**核对 HTTP 码与字节数后才追加**到分段：
  - 返回 `206`：只取本段该有的字节数（多出的截掉），保证段不会膨胀；
  - 返回 `200`（镜像中途丢了 Range 支持，把整包吐回来）：**不再往分段里追加**，改存整包兜底文件，整包尺寸合格就直接用它落位。
  任一段没下全自动重试（最多 5 轮，失败轮退避）；**全段尺寸严格校验通过才拼接 + `chmod +x` + `mv` 落位**——尺寸对不上绝不落位，避免拼出坏文件。
- **超量护栏**：拼接前比对「已下字节总和」与包体积，若超过 `包体积 × 1.2` 立即中止（`RC=70`，提示「下载量异常(超过包体积)，已中止」）并清理临时文件——彻底杜绝「下载量超过包本身还在继续下」的毛病。
- **③ 回退**：镜像不支持 Range（返回 200，例如局域网 Python `http.server`）或大小未知时，自动退回单连接 `curl -C -` 逐线路下载。
- **curl 用绝对路径**：`/data/data/com.minikano.f50_sms/files/curl`。之前依赖 `command -v curl`，
  UFI-TOOLS 的 socat root shell 在 ttyd 已跑时 PATH 不含该目录，会退到 Android 上并不存在的 `wget` →「有时能下、有时直接失败」。
- **停滞检测**：`--speed-limit 8192 --speed-time 20`，低于 8 KB/s 持续 20 秒判卡死，该段重试/换线，已下字节保留（换线不丢进度）。
- **线路测速按钮（B 方案）**：版本卡右侧「线路测速」——现场对全部候选各拉 512 KB，输出 `host  HTTP 码  KB/s  耗时`，
  用来判断是网络问题还是某镜像问题。
- **部署入口收窄（v1.4.1）**：部署页已移除「手填直链 / 手机路径 / 上传」三种方式，只保留自动下载最新版。
  新增设备（未安装）直接点「立即部署」即可，无需再手动准备二进制。

版本比较按 `v0.1.3584` 拆成数字逐位比（`0.1.3584 > 0.1.3581`），只有确实更新才提示。
查询优先直连 `releases/latest` 的 `Location` 头，直连不通时自动走 **jsDelivr 版本接口**（`data.jsdelivr.com/.../resolved`，国内可达、体积极小），再兜底 GitHub API；
失败再退回 `gh-proxy.com` 反代 API，仍失败就按内置 `DEFAULT_TAG` 兜底。

装好后会在输出末尾看到版本行：

```
VER=v0.1.3060
[i] 服务仍在跑旧进程，回状态页点「重启」才切到新版本
```

`mv` 只是换目录项，正在跑的进程仍握着旧 inode。所以**必须重启**：不重启的话磁盘上
已经是新版、`magpie --help` 也显示新版，但 3425 端口跑的还是旧代码。

不想留旧版的备份机制：没做。70 MB 一份，2 GB 存储上留两份不值当；装坏了重下一次即可，
`mv` 前失败也不会破坏现有文件。

### 版本号从哪来

magpie 没有 `version` 子命令，插件读的是 Go 嵌在二进制里的 buildinfo：

```
mod	github.com/yetone/magpie	v0.1.3056
```

用 `grep -ao "mod.github.com/yetone/magpie.v[0-9][0-9.]*"` 取这段，结果缓存到 `.ver`，
只在 `[ "$BIN" -nt "$VF" ]` 成立时重算——70 MB 扫一遍约 1 秒，状态页 5 秒轮询不能每次扫。
取不到就显示 `unknown`（buildinfo 被 strip 掉的构建会这样）。

状态页「二进制」显示成 `v0.1.3056 · 66.8 MB · 2026-11-05 22:35`；
部署页「版本与更新」里的「已装 magpie」显示同一组信息。

## 三、首次配置顺序

面板 5 个页签，按这个顺序点一遍（没装二进制时首次打开会自动落在「部署」页）：

1. **部署** → 点「立即部署（自动下载最新版）」。进度条走到「✓ 完成」即可；超时会自动换线重试。
2. **配置** → 默认值基本可以直接存：`MAGPIE_ADDR=0.0.0.0:3425`、网页控制台 `0.0.0.0:3040`、
   **账号发现默认开启**、关闭匿名统计。想省内存再勾「关闭账号发现」。保存后生成 `magpie/env.sh`。
3. **状态** → 「启动」。状态变「运行中」、绑定显示 `0.0.0.0`、网页控制台给出完整链接。
   点「打开网页」进控制台，在里面配 provider（服务商）和 gateway key —— 面板不再重复一套 UI。
4. **自启** → 「安装自启/看护」。

## 四、网页控制台与客户端

### 默认就开网页，端口 3040

`magpie serve` 本身只跑 API（3425）；插件默认带 `--web=0.0.0.0:3040` 一起起网页，
同一进程，多占一点内存。

| 配置页「网页控制台」填 | 结果 |
| --- | --- |
| 留空 / `0.0.0.0:3040` | 局域网打开 `http://192.168.0.1:3040` |
| `127.0.0.1:3040` | 只有设备本机能开 |
| `off` | 只跑 API，不开网页 |

状态页只显示**绑定**（`0.0.0.0` 所有网卡 / `127.0.0.1` 仅本机）与**网页控制台**
（带 `?k=` 的完整链接，端口没起来会标 `[未监听]`）。局域网地址那一行已经去掉；
API 地址仍在下面「怎么用」卡片里。

### 网页必须带 `?k=口令`

这是最容易误判成"打不开"的一步。magpie 的网页在鉴权后面：

- `MAGPIE_WEB_KEY` 没设 → 每次启动**随机**生成一个，只在启动日志里打印一次
- 直接开 `http://192.168.0.1:3040`（不带 `?k=`）→ 返回的是**要你粘贴口令的登录页**，
  不是 404，也不是页面坏了
- 带对了 → `Set-Cookie` 后跳回干净地址，之后浏览器记住

插件默认**不写** `MAGPIE_WEB_KEY`，也就是每次重启换一个随机口令。为此状态页会自己
从日志里抓最近一次的 `?k=`，直接拼成可用链接；抓不到就显示裸地址并提示「口令见日志页」。

想固定口令：配置页点「生成随机口令」（或自己填 ≥16 位字母数字），保存后写进 `env.sh`，
之后链接不再变。

日志页里能直接看到 magpie 自己打印的：

```
● magpie web on http://192.168.0.1:3040/?k=xxxxxxxx
  on the network http://192.168.0.1:3040/?k=xxxxxxxx
```

状态页若显示 `[未监听] http://…`，说明端口没起来（多半是没重启，或者地址填错），
去日志页看 `starting magpie serve --web=…` 与随后的报错。

### 客户端

任何 OpenAI 兼容客户端（dsh、Cherry Studio、Open WebUI…）：

```
Base URL:  http://<F50 的局域网 IP>:3425/v1
API Key:   网页控制台里生成的 gateway key
Model:     deepseek/deepseek-chat（以「模型清单」里的为准）
```

`MAGPIE_ADDR` 一旦不是 loopback，就**必须**有至少一个启用的 gateway key，否则远程请求
一律 403 —— 这是 magpie 自己的行为，不是插件加的。

## 五、自启与看护

原厂 Android 没有 systemd，`magpie daemon install` 也没法用。插件用的是 UFI-TOOLS 自己的钩子：

- `/sdcard/ufi_tools_boot.sh` —— 开机执行一次
- `/sdcard/ufi_tools_schedule.sh` —— **约每 30 秒执行一次**（设备上唯一稳定的 cron 替代）

插件往这两个文件里各写一段带 `# >>> MAGPIE_F50_GUARD` 标记的代码，调用 `magpie/run.sh`。
`run.sh` 自身是幂等的：pid 文件里的进程还活着就直接 `exit 0`，所以 30 秒巡检不会重复拉起；
进程被杀掉后，最迟半分钟内自动回来。

两个脚本的原有内容会保留，重复安装只留一块，卸载时按标记整段摘除。

## 六、已知限制

- **内存**：T760 + 2 GB，`magpie serve` 常驻几十 MB 量级，但并发流式请求多时会被系统盯上。
  建议 `MAGPIE_NO_ACCOUNTS=1`、不跑 `tui`/`web`。
- **DNS**：Android 的 resolv 由 netd 管，`/etc/resolv.conf` 常年是空的。设备能上网（诊断里
  `ping 223.5.5.5` 通）就行；若 magpie 报域名解析失败，在「配置 → 附加环境变量」里加
  `export GODEBUG=netdns=go` 或显式 `export ANDROID_ROOT=/system`。
- **OAuth 类 provider**（Claude 订阅、Codex 等）需要浏览器开授权页，headless 环境没有。
  纯网关场景走 API Key 的 provider。
- **清数据即消失**：二进制和配置都在 UFI-TOOLS 的私有目录，清 UFI-TOOLS 数据/升级卸载会一起没。
- **端口**：3425 被占时改 `MAGPIE_ADDR`，面板会按 `env.sh` 里的实际端口显示监听状态与地址。
- **权限**：所有写操作走 `POST /api/root_shell`，需要 UFI-TOOLS 的「高级功能」开着（它负责拉起
  socat 的 root shell socket）。没开时面板会直说，不会装作成功。

## 七、卸载与清理

面板「部署」页底部有两个按钮，作用范围不同：

| 按钮 | 做了什么 | 留下什么 |
| --- | --- | --- |
| 卸载 magpie | 停进程 → `rm -rf <DIR>`（二进制、env.sh、run.sh、日志、pid、home/tmp）→ 从 boot.sh / schedule.sh 摘掉 `# >>> MAGPIE_F50_GUARD` 整块 → 清 `/data/local/tmp/.mpg_*.sh` | 面板本身；手机 Download 里的原始二进制 |
| 移除插件本体 | 读 `/api/get_custom_head`，按 `[KANO_PLUGIN_START] magpie-f50.js` 标记整段删除，写回 | 别的插件/自定义 head 内容不受影响；刷新页面后面板消失 |

顺序建议：先「卸载 magpie」，再「移除插件本体」。反着点也行，只是面板没了就只能手工清。

两个细节：

- 只读脚本（状态轮询、诊断、读配置）已改成**不建目录**，所以卸载后停在面板上也不会把
  `<DIR>` 重新建出来。
- 清理 `/data/local/tmp` 时会跳过当前正在执行的那个脚本（`$0` 判断），不会把自己删到一半。

手工兜底（面板进不去时，用 UFI-TOOLS 的 root shell 或 adb shell su 跑）：

```sh
kill $(cat /data/data/com.minikano.f50_sms/files/magpie/magpie.pid) 2>/dev/null
rm -rf /data/data/com.minikano.f50_sms/files/magpie
sed -i '/# >>> MAGPIE_F50_GUARD/,/# <<< MAGPIE_F50_GUARD/d' \
    /sdcard/ufi_tools_boot.sh /sdcard/ufi_tools_schedule.sh
rm -f /data/local/tmp/.mpg_*.sh
```

插件本体在 UFI-TOOLS 界面里把「自定义 head」清空即可（或把 `<!-- [KANO_PLUGIN_START] magpie-f50.js -->`
到 `<!-- [KANO_PLUGIN_END] magpie-f50.js -->` 这一段删掉，保留其它内容）。

## 八、排错

面板「状态 → 运行诊断」一次打印：身份、root sock、二进制、执行测试、进程、端口、
resolv、外网连通、内存、存储。常见三条：

| 现象 | 原因 |
| --- | --- |
| `没有找到 socat 创建的 sock (高级功能是否开启？)` | UFI-TOOLS 高级功能没开，去设置里打开并等它重启服务 |
| `HELP_RC=126/127` | 二进制架构不对（要 arm64 Android 版）或 SELinux 拦了 exec |
| 启动后立刻变「已停止」 | 看日志页；多半是 provider 没配或 `MAGPIE_ADDR` 端口被占 |
| 浏览器开 `192.168.0.1:3425` 空白/404 | **正常**，3425 只有 API；网页默认在 3040 |
| 客户端请求 403 | `MAGPIE_ADDR` 不是 loopback 但没生成/没启用 gateway key |
| 「看看目录里有什么」只有 `total 0` 和 `/sdcard -> …` | root 下 `/sdcard` 不可用，属于正常；新版会把四个候选挂载点都列一遍，装的时候也会自动换路径 |
| 版本显示 `unknown` | buildinfo 被 strip 或不是官方构建；功能不受影响，重下官方资产即可 |
| 网页出现「输入 key」表单 | 直接用状态页给的 `?k=` 链接；口令每次重启会变，见日志页 |

日志在 `magpie/magpie.log`，面板最多回显 160 行，可 4 秒自动刷新。
