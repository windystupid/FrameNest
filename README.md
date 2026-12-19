# 帧巢 FrameNest

**粘贴代码看动画，拖动画面改代码。**

[下载 Windows 版](https://github.com/windystupid/FrameNest/releases/download/v2.2/FrameNest2.2.exe) · [下载单文件网页版](https://github.com/windystupid/FrameNest/releases/download/v2.2/FrameNest2.2.html) · [2.2 更新说明](https://github.com/windystupid/FrameNest/releases/tag/v2.2)

帧巢是一款本地运行的 2D 动画编辑器，适合制作视频解说动效、角色小动画和动态插图。把自己写的或 AI 生成的动画代码粘贴进来，就能播放、暂停和逐帧查看。对于可编辑部件，直接在预览区拖动，松手后帧巢会把新的位置写回源码。

![大鹅骑车，墨镜落到脸上并跟随头部运动，黄色草帽轻轻弹起](goose-ride.gif)

[查看《大鹅骑车》完整示例代码](goose-ride.js) · 10 秒 · 16∶9
<img width="1763" height="1136" alt="{970AAC50-9C24-4948-9826-9EAA0B40B7A5}" src="https://github.com/user-attachments/assets/37690fbc-bc64-41b1-a746-647a840fa6e2" />

墨镜只需要设定一次跟随对象。大鹅骑向前方、头部上下起伏时，墨镜会跟着动。给墨镜单独加几个关键帧，就能做出从空中落到鼻梁上的效果。

## 快速开始

| 版本 | 打开方式 |
| --- | --- |
| Windows 桌面版 | 双击 `FrameNest2.2.exe`，通过本机 Edge 或 Chrome 启动独立窗口 |
| 单文件网页版 | 用桌面版 Edge 或 Chrome 打开 `FrameNest2.2.html` |

两种版本都可以离线使用，无需安装 Node.js、Python 或额外的动画框架。Windows 版尚未进行数字签名，可在发布页核对 SHA-256 校验值。

### 试着让草帽跳一下

1. 打开默认的骑车示例，点击黄色草帽。左侧代码区会高亮对应的元素数据。
2. 在第 0 秒点击右侧的 **关键帧**，记录草帽的初始位置。
3. 将时间轴移到第 0.5 秒，把草帽向上拖一点。松开鼠标，帧巢会自动记录新的关键帧。
4. 移到第 1 秒，把右侧的 **水平** 和 **垂直** 都改回 `0`。
5. 按 `Home` 回到开头，再按空格播放。草帽会弹起、落下，并继续跟随大鹅前进。

想试自己的动画，点击 **粘贴代码** 后按 `Ctrl+V`，也可以通过 **选择本地文件** 载入示例脚本。

## 主要功能

| 功能 | 可以做什么 |
| --- | --- |
| 画面与代码同步 | 点击部件定位源码，拖动、缩放、旋转或删除部件。修改源码后也能看到预览更新 |
| 图层编辑 | 右键在指定位置添加文字、本地图片、矩形、椭圆、星星或箭头，调整颜色、不透明度和层级，锁定或隐藏图层 |
| 动画与镜头 | 分别为元素、角色和镜头设置关键帧，自动补间。新增图层可以跟随指定部件运动 |
| 时间轴 | 逐帧查看、循环播放、调整预览速度，结合音频波形和字幕校准节奏 |
| 工程与导出 | 保存 `.nest.json` 工程，截取当前帧为 PNG，或选取时间区间导出带音频的 MP4。支持横屏、竖屏和方形画布 |

## 哪些代码可以直接编辑？

帧巢支持 Canvas 2D 绘图片段、`draw(g, t, p)` 动画、自包含 HTML 和内联 SVG。普通代码可以整体预览，也可以在上面叠加可编辑图层。

要让已有角色的帽子、眼睛或车轮可以单独选中，需要在 `FN_ELEMENTS` 中声明部件，再用 `p.part()` 把它和绘制代码关联起来。帧巢不会自动拆分任意网页或 Canvas 画面。

<details>
<summary>展开可直接粘贴的「浮动小球」示例</summary>

```js
// @FrameNest 2
const FN_ELEMENTS = [
  {"id":"ball","name":"小球","type":"part","color":"#ffb347",
   "x":0,"y":0,"scale":100,"rot":0}
]; // @endFrameNest

function draw(g, t, p) {
  const x = p.w / 2;
  const y = p.h / 2 + 60 * Math.sin(Math.PI * t);
  p.part("ball", [x, y, 120, 120], ball => {
    g.fillStyle = ball.color;
    g.beginPath();
    g.arc(x, y, 60, 0, Math.PI * 2);
    g.fill();
  });
}
```

`t` 表示当前秒数。`p.part()` 的第二个参数依次为选框中心的横坐标、纵坐标、宽和高。暂停后拖动小球，再播放，它会围绕新的位置继续浮动。

</details>

## 2.2 版更新

- 拖动时实时显示坐标，松手后只更新发生变化的代码行，保留未改动的绘制代码高亮。
- 鼠标停留在同一部件上时，减少重复的选框绘制。松手时主动释放鼠标捕获。
- Windows 版使用独立浏览器配置和软件绘制。可在 **帮助 → 拖动诊断** 查看最近一次松手后的同步、绘制和草稿写入耗时。

## 使用提示

- `Ctrl+S` 保存完整工程，`Ctrl+Z` 撤销，`Ctrl+Y` 重做。跨设备或跨版本继续制作时，请保留工程文件。
- 仅运行可信代码。网页动画需内联脚本和样式，暂不支持直接加载依赖外部资源、JSX 或 npm 包的项目。
- 导出 MP4 需要浏览器支持相应的视频编码功能。建议使用新版桌面 Edge 或 Chrome。


## 项目文件

- [FrameNest2.2.html](FrameNest2.2.html) 包含编辑器、绘制逻辑、内置示例和第三方许可说明。下载到本地即可运行。
- [FrameNest2.2.cs](FrameNest2.2.cs) 是 Windows 启动器源码，编译时将 HTML 作为名为 `studio` 的资源嵌入，并使用 [mark.ico](mark.ico) 作为应用图标。
- 编辑器内置 Prism 和 [Mediabunny 1.66.0](https://www.npmjs.com/package/mediabunny/v/1.66.0)。打开「帮助 → 第三方许可」可以查看许可原文。
