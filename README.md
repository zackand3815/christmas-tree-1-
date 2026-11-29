# christmas-tree v17.6 — Aurora Noël

极光圣诞树（Three.js / Vite 构建产物），可直接部署到 GitHub Pages。

## 结构

```
index.html              入口（相对路径引用 assets / audio / fonts）
blessing.js             链接祝福层（?to= &msg= &from=）
share.html              祝福链接生成器（可视化填写 + 复制）
assets/                 打包后的 JS + CSS
audio/                  BGM（Christmas by Ikson / Silent Night Music Box）
fonts/                  Cormorant（woff2）
favicon.png
.nojekyll               关闭 Jekyll
```

## 链接祝福（新增）

在网址后加参数即可让打开的人看到专属祝福卡片：

```
https://<user>.github.io/christmas-tree/?to=妈妈&msg=圣诞快乐！|愿你被这个世界温柔以待。&from=小明
```

- `to` 称呼，`msg` 祝福语（`|` 表示换行），`from` 署名
- 不在 React 树里，浮层独立，不会被场景重渲染覆盖
- 首屏显示完整卡片；进入 3D 场景后自动收进右上角「💌」胶囊，点开可再看
- 带 `to` 时浏览器标题会变成「给 XXX 的圣诞祝福 · Merry Christmas」
- 纯前端渲染，不需要后端，链接永久有效

不想手动拼参数，用站内的 `share.html`：填表 → 点「生成链接」/「复制」→ 发出去。

## 部署到 GitHub Pages（网页操作）

1. 新建仓库（Public）
2. Add file → Upload files，把本目录所有内容拖进去（含 `assets/`、`audio/`、`fonts/`、`blessing.js`、`share.html`、`.nojekyll`）
3. Commit → Settings → Pages → Source: `Deploy from a branch` → `main` + `/ (root)` → Save
4. 1~2 分钟后访问 `https://<用户名>.github.io/<仓库名>/`

## 部署（命令行）

```bash
git init -b main && git add -A
git commit -m "deploy v17.6"
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

## 注意

- 用了 ES module + 动态 import，**必须 http(s) 访问**；本地双击 `index.html` 会白屏，用 `server.mjs` 或任意静态服务器预览
- 首次进入需点击一次才播放音乐（浏览器策略）
- 全部路径为相对路径，部署在 `/<仓库名>/` 子路径下正常
- 2026-11-29 KV 绑定完成
