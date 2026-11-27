# 王森山 · 个人作品集

增长运营方向（内容运营 / 社群运营 / 用户增长 / 数据整理）的个人作品集网站。
纸感编辑风：编号章节 + 宋体大标题 + 米白纸面。纯静态，无构建步骤，无依赖。

## 结构

```
index.html              页面结构与文案
assets/css/style.css    设计系统（含深色主题、响应式断点）
assets/js/data.js       ← 作品数据，唯一数据源
assets/js/main.js       交互逻辑
assets/resume.pdf       简历下载
```

## 增删作品

优先改 `assets/js/data.js` 里的 `WORK_DATA` 数组，一个对象就是一个作品：

| 字段 | 说明 |
| --- | --- |
| `id` | 唯一标识，页面地址 `?work=<id>` 可直接打开详情 |
| `tag` / `tagKey` | 显示名 / 分类键（intern 实习经历、venture 创业项目、content 内容运营、community 社群运营） |
| `title` / `subtitle` | 标题 / 一句话副标题 |
| `period` / `role` | 时间 / 承担的角色 |
| `cover` | 封面图形，可选 cover-a 到 cover-e（没有图片时使用） |
| `image` | 可选，封面图。页面内上传会自动压缩成 base64 存进来，也可以填 `assets/covers/xxx.jpg` 这种路径 |
| `summary` | 卡片上的两行描述 |
| `metrics` | 数据，形如 `[{v:"0→1000", l:"粉丝"}]`，最多显示 3 个 |
| `detail` | 详情里的背景与判断 |
| `process` | 详情里的过程要点，字符串数组，一行一条 |

也可以直接点页面右下角「添加 / 修改作品」：列表里每一行都有「修改」和「删除」，
表单支持新增与就地编辑；改完点「导出 JSON」把结果贴回 `data.js` 永久保存。

> 发给 HR 时可以用 `index.html?clean=1` 打开，编辑入口会自动隐藏。

## 本地预览

直接双击 `index.html`；或在目录内起一个静态服务：

```bash
python -m http.server 8000
```

## 部署

托管在 GitHub Pages，`main` 分支根目录，推上去即可访问
`https://<用户名>.github.io/<仓库名>/`。
