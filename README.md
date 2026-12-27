# 借灯一跃 · Lantern Leap

**V1.0 离线试玩版 · 部分源码公开**

点一下起跳，半空再点一下，让灯笼接住小猫。停多久都可以。等你准备好，再点一下，从灯上跳到屋顶。

三章，24 关，72 条金鱼。无需联网或注册。三个版本任选一个，进度分别保存在本机。

## 选一个版本试玩

| 设备 | 下载 | 打开方式 |
| --- | --- | --- |
| 安卓手机 | [Android APK](https://github.com/zieang88888/lantern-leap/releases/download/v1.0/LanternLeap-Android-v1.0.apk) | Android 10 及以上，需较新的系统 WebView。下载后安装，使用测试签名。 |
| Windows 电脑 | [Windows x64 EXE](https://github.com/zieang88888/lantern-leap/releases/download/v1.0/LanternLeap-Windows-x64-v1.0.exe) | Windows 10 或 11，需已安装 .NET Framework 和 WebView2。下载后双击，F11 切换全屏。未做商业签名。 |
| 离线网页 | [本地 HTML](https://github.com/zieang88888/lantern-leap/releases/download/v1.0/LanternLeap-Web-offline-v1.0.html) | 下载并保存完整 HTML 文件，在电脑上用新版 Edge 或 Chrome 打开。无需启动服务器。 |

三个版本都需要支持 WebAssembly 的浏览器或 WebView。没有 iOS 安装包。手机聊天窗口的文件预览无法代替浏览器或安装包。

## 想试试第 7 关？

在首页进入「好友挑战」，输入 **MJ6rf0a0**。区分大小写，两处 0 都是数字零。可以先看回放，也可以直接挑战。你要追的是三条鱼、三盏灯、落点准度 97 的那只猫。先比鱼多，再比用灯少，最后比落点准度高。好友挑战不会越过主线解锁。

平时用手指点画面，电脑也可以按空格。第一关第一次玩时，等小猫在半空停下来再点。白色虚线表示当前的起跳路线，金色虚线提示此刻放灯后下一跳的方向。卡关时可在暂停菜单里看示范。

## 这份仓库里有什么

[轨迹计算示例](example/leap.cjs) 节选自跳跃轨迹计算代码，另附第 1 关的独立算例。安装 Node.js 后在仓库根目录运行 `node example/leap.cjs`，可以查看灯的位置以及小猫抵达终点前后的坐标。试玩游戏无需 Node.js。

完整的关卡生成、工程源文件、美术工程、签名材料均未公开。发布文件包含运行游戏所需的编译代码、前端运行脚本和内嵌素材。GitHub 自动生成的 Source code 包仅含说明和示例。请从上表或 [Releases](https://github.com/zieang88888/lantern-leap/releases/tag/v1.0) 获取可玩文件。
