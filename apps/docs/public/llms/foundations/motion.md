# 动效

短、快、可关闭。动效只用于交代状态变化与空间关系，时长集中在 140–320ms：换色 140ms、展开 220ms、大布局 320ms，使用 Axis 的 ease-edge 与 Stoa 的 motion-ease，并尊重 prefers-reduced-motion。

## 时长

令牌 motion.duration.* 统一控制过渡与动画时长。

`motion.duration.instant`0ms

状态切换不需要过渡时使用

`motion.duration.fast`140ms

悬停、按下、焦点环与颜色过渡

`motion.duration.base`220ms

下拉、气泡与对话框进出场

`motion.duration.slow`320ms

较大布局展开或页面级过渡

## 缓动

三条 cubic-bezier 曲线覆盖进入、微交互与往返。曲线卡片按令牌值实时绘制。

`motion.ease.out`cubic-bezier(0.16, 1, 0.3, 1)

进入、退出与位移；Axis 的 ease-edge，默认优先

`motion.ease.standard`cubic-bezier(0.2, 0.7, 0.2, 1)

颜色、边框与背景微交互；Stoa 的 motion-ease

`motion.ease.inOut`cubic-bezier(0.65, 0, 0.35, 1)

屏内往返、展开与收起

## 过渡示例

把指针悬停或键盘聚焦在卡片上，感受三档时长。VisibleUI 组件在全部样式中使用同样的节奏：140ms 换色、220ms 浮层、320ms 大布局。

motion.duration.fast140msmotion.duration.base220msmotion.duration.slow320ms

在 `prefers-reduced-motion: reduce` 下，组件库把过渡缩短至 0.01ms 并停用加载旋转动画。

## 使用规则

### 推荐

- 只过渡 opacity、transform 与颜色，避免触发布局抖动。
- 浮层用淡入 + 4px 以内位移，时长不超过 220ms；不做缩放或回弹。
- 为减少动效偏好提供降级，加载态保留可读的 aria-busy。

### 避免

- 不做弹跳、缩放或超过 320ms 的入场动画。
- 不用动效阻塞操作，或让用户等待动画结束才能继续。
- 不让动效成为唯一的关键信息载体。

---

[返回文档索引](/llms.txt)
