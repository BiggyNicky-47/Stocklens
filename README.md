# StockLens

StockLens 是可安装的家庭库存和食谱 Web App。

[观看最新 Demo（MP4）](Stocklens.mp4) · [品牌与 Logo 设计](Brand-Design)

## 运行和安装

在项目目录运行 `node serve.mjs`，访问 http://localhost:4173/。用手机时，将本目录部署到 HTTPS 静态站点，再在 iPhone Safari 的分享菜单选择「添加到主屏幕」，或在 Android Chrome 菜单选择「安装应用」。

## 摄像头

### StockLens Cam S1 产品概念

![StockLens Cam S1 雾白紧凑版正面](Hardware-Concept/White-Study/CAM-S1-compact-front.png)

[雾白版设计](Hardware-Concept/White-Study) · [磁吸安装](Hardware-Concept/CMF-Study/door-edition/CAM-S1-magnetic-installation.png) · [镜头细节](Hardware-Concept/CMF-Study/cam-s1-optical-detail.png) · [材料与结构](Hardware-Concept/CMF-Study/cam-s1-material-structure.png)

- 本机摄像头可识别常见果蔬、肉类、蛋、豆腐和部分包装乳制品，显示识别框和数量。首次加载需联网下载约 155 MB 的量化模型。画面在当前浏览器内处理。
- 备用 Android 手机需要 Android 12 或更新版本、BLE 广播功能和 StockLens 摄像头伴侣。先在系统蓝牙设置中配对两台设备，再在备用手机开启广播。主端用支持 Web Bluetooth 的 Chrome 或 Edge，打开扫描台并选「蓝牙连接 Android 手机」。在备用手机核对接收端并点「允许本次连接」，便会传送低速预览图片。保持伴侣应用在前台。iPhone 可用本机摄像头。
- StockLens 配套摄像头入口使用 Web Bluetooth。摄像头固件需要广播服务 `94718f30-0dab-4eb4-a62f-bc1e500a1100`，并从通知特征 `94718f31-0dab-4eb4-a62f-bc1e500a1100` 发送以换行结束的 UTF-8 JSON，例如 `{"counts":{"tomato":3,"apple":2}}`。该接口接收设备识别计数。现有摄像头需核对固件协议，Safari 不提供网页蓝牙直连。
- 「实时观察」持续刷新可见数量。确认后更新本次列出的食材总数，未入镜的种类不会被清空。可手动调整计数，或者手动添加模型识别范围以外的食材。

## 食谱

家庭人数用于按比例计算食材量，偏好影响排序，已知饮食禁忌用于筛选食谱。过敏者仍需核对包装成分和交叉接触。每道菜提供分步教程及 YouTube 和小红书搜索入口。家庭和库存数据保存在当前浏览器。
