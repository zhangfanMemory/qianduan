# 精品商城前端页面

## 快速开始

### 方法一：直接打开（最简单）

1. 找到项目文件夹中的 `index.html` 文件
2. 双击文件，会在默认浏览器中打开
3. 或者右键点击 `index.html`，选择"打开方式" → 选择浏览器

### 方法二：使用本地服务器（推荐）

使用本地服务器可以避免一些跨域问题，体验更好。

#### 使用 Python（如果已安装）

在项目目录下打开终端，运行：

```bash
# Python 3
python3 -m http.server 8000

# 或 Python 2
python -m SimpleHTTPServer 8000
```

然后在浏览器访问：`http://localhost:8000`

#### 使用 Node.js（如果已安装）

```bash
# 安装 http-server（只需安装一次）
npm install -g http-server

# 在项目目录运行
http-server -p 8000
```

然后在浏览器访问：`http://localhost:8000`

#### 使用 VS Code Live Server 插件

1. 在 VS Code 中安装 "Live Server" 插件
2. 右键点击 `index.html`
3. 选择 "Open with Live Server"

### 方法三：使用 macOS 的 open 命令

在终端中进入项目目录，运行：

```bash
cd /Users/Zhuanz1/Downloads/qianduan
open index.html
```

## 项目结构

```
qianduan/
├── index.html      # 主页面
├── styles.css      # 样式文件
├── script.js       # 交互脚本
└── README.md       # 说明文档
```

## 功能说明

- ✅ 首页大图轮播（自动切换，支持手动控制）
- ✅ 品牌分类（衣服、鞋子、包包、配饰）
- ✅ 热点商品展示（6个商品卡片）
- ✅ 会员权限展示（三个等级）
- ✅ 响应式设计（支持手机、平板、桌面）

## 注意事项

- 页面使用了 Unsplash 的图片作为示例，需要网络连接才能正常显示
- 如果图片加载失败，可以替换为本地图片路径
- 所有功能都是前端实现，无需后端服务器

## 停止服务器

如果使用了本地服务器，在终端中按 `Ctrl + C` 即可停止。

