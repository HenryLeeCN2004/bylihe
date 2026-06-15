# Henry Lee / 李赫 Portfolio

Next.js App Router + Tailwind CSS personal portfolio for Henry Lee / 李赫.

## 运行

```bash
npm install
npm run dev
```

打开 `http://localhost:3000`。

## 修改内容

- 项目文字、年份、标签、图片、视频：改 `app/data/works.ts`
- 图片素材：放进 `public/images/项目名/`
- 视频素材：放进 `public/videos/项目名/`
- 首页 Hero：改 `components/Hero.tsx`
- 作品卡片：改 `components/WorkCard.tsx`
- 视频/图片兜底逻辑：改 `components/VideoBlock.tsx`
- 滚动出现动效：改 `components/Reveal.tsx`
- 平滑滚动和顶部进度条：改 `components/SmoothScroll.tsx`

## 动效参数

关键参数已用中文注释标在代码里，常用位置：

- `app/globals.css`：全站淡入距离、速度、卡片圆角、hover 放大比例、阴影强度
- `components/WorkCard.tsx`：3D tilt 幅度、首页视频自动播放数量
- `components/Hero.tsx`：Hero 磁吸按钮强度
- `components/SmoothScroll.tsx`：Hero parallax 强度
- `components/VideoBlock.tsx`：视频 muted、playsInline、loop、autoPlay 设置

系统开启 `prefers-reduced-motion: reduce` 时，复杂位移和动画会自动收敛。

## 内容上传与维护

### 1. 修改首页和项目详情文字

打开 `app/data/works.ts`。每个项目是一组对象：

```ts
{
  slug: "qualia",
  title: { en: "QUALIA", zh: "QUALIA" },
  subtitle: { en: "Poetic Memory Terminal", zh: "诗意记忆终端" },
  year: "2026",
  category: [
    { en: "HCI", zh: "HCI" },
    { en: "AI Research", zh: "AI 研究" }
  ],
  description: {
    en: "English homepage description.",
    zh: "中文首页简介。"
  }
}
```

- `title`：项目标题
- `subtitle`：项目副标题
- `year`：年份
- `category`：项目标签
- `description`：首页卡片简介
- `overview` / `process` / `outcome`：详情页三个正文板块

英文和中文是分开写的，不需要一一硬翻。中文可以写得更克制、更像官网文案。

### 2. 上传 / 替换图片

图片放在 `public/images/项目名/` 里，例如：

```txt
public/images/qualia/cover.jpg
public/images/qualia/01.jpg
public/images/qualia/02.jpg
public/images/qualia/03.jpg
```

代码里引用时不要写 `public`：

```ts
coverImage: "/images/qualia/cover.jpg",
gallery: [
  "/images/qualia/01.jpg",
  "/images/qualia/02.jpg",
  "/images/qualia/03.jpg"
]
```

### 3. 上传 / 替换视频

视频放在 `public/videos/项目名/` 里，例如：

```txt
public/videos/qualia/demo.mp4
```

代码里这样引用：

```ts
coverVideo: "/videos/qualia/demo.mp4",
video: "/videos/qualia/demo.mp4"
```

- `coverVideo`：首页卡片封面视频
- `video`：项目详情页大视频区
- 没有视频时，可以删除 `coverVideo` 或 `video` 这一行，网站会自动用图片或高级占位视觉兜底。

### 4. 新增一个项目

在 `works` 数组里复制一个已有项目对象，修改：

- `slug`：英文小写路径，比如 `"new-project"`
- `title` / `subtitle` / `description` / `overview` / `process` / `outcome`
- `coverImage` / `coverVideo` / `gallery` / `video`

新增后访问地址会自动变成：

```txt
/work/new-project
```

### 5. 修改首页固定文案和导航

打开 `app/data/site.ts`：

- `siteCopy.nav`：导航文字
- `siteCopy.hero`：首页 Hero
- `siteCopy.home`：Selected Works / Practice / About
- `siteCopy.footer`：底部联系区
- `siteCopy.detail`：详情页固定栏目名

### 6. 调整视觉参数

打开 `app/globals.css`，最上方这些变量可以直接改：

```css
--card-radius: 30px;      /* 卡片圆角 */
--media-radius: 24px;     /* 小卡片图片/视频圆角 */
--shadow-strength: ...;   /* 阴影强度 */
--reveal-distance: 28px;  /* 淡入距离 */
--reveal-speed: 820ms;    /* 动画速度 */
--hover-scale: 1.018;     /* hover 放大比例 */
```
