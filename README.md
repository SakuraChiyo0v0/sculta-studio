<h1 align="center"><img src="public/mark.svg" width="34" height="34" alt=""> Sculta Studio</h1>

<p align="center">
  <strong>用鼠标搭建 3D 场景，把改动存成代码。</strong><br>
  开源的 <a href="https://github.com/wrong-nebula/sculta">Sculta</a> 可视化编辑器。在本地浏览器里建模、改脚本，也能把参考图交给 Codex 或自选模型。
</p>

<p align="center">
  <a href="https://sakurachiyo0v0.github.io/sculta-studio/"><strong>在线试玩 ↗</strong></a> ·
  <a href="#快速开始">本机安装</a> ·
  <a href="#编辑器导览">界面导览</a> ·
  <a href="#自定义模型和参考图">模型与参考图</a> ·
  <a href="#接入-codex">Codex</a> ·
  <a href="#保存和导出">导出</a> ·
  <a href="README.en.md">English</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/studio.png">
    <img src="docs/editor.webp" width="100%" alt="Sculta Studio 完整操作界面。左侧是场景树，中央是可旋转视口，右侧是变换和材质属性，底部是快捷操作和对话框。">
  </picture>
  <br>
  <sub>编辑器实录 · 改色、添加、旋转、撤销　<a href="docs/studio.png">查看静态截图</a></sub>
</p>

## 快速开始

**[直接打开编辑器 →](https://sakurachiyo0v0.github.io/sculta-studio/)** 无需安装或登录。网页版支持建模、脚本修改和导出。点击「本地指令」查看例子，也可以直接输入「把屋顶换成樱花粉，院子里加一棵樱花树」。这些固定指令只在浏览器里解析。自由对话和参考图需要[本机版](#自定义模型和参考图)。

### 在电脑上运行

准备好 **Node.js 22.13+**、npm 和支持 WebGL 2 的浏览器。推荐 Node.js 24。首次安装依赖需要网络。

```sh
git clone https://github.com/SakuraChiyo0v0/sculta-studio.git
cd sculta-studio
npm ci
npm run build
npm start
```

打开 [**127.0.0.1:4173**](http://127.0.0.1:4173/)。第一次启动会载入示例，可以直接编辑，无需注册或配置 API 密钥。

**复现上面的演示**　点击视口下方的「把屋顶换成樱花粉」和「院子里种一棵樱花树」，再拖动鼠标左键环顾场景。按两次 `Ctrl + Z` 回到起点。这两个快捷操作在本地执行，不调用 AI。

**本机版的材质与环境**　在右侧「属性」中试试白瓷、陶土、黄铜等六种材质，切到「环境」可选晴日、落日、柔光或蓝调，调整曝光、光线角度、投影和背景。请用本机版的 Studio 项目文件保存环境设置，当前在线试玩版还不保留这些设置。GLB 保留部件材质，场景灯光只影响预览和图片。

## 编辑器导览

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/transform.png"><img src="docs/transform.png" width="100%" alt="Sculta Studio · 视口与属性"></a>
      <br><strong>视口与属性</strong><br>
      从左侧场景树选择部件，拖动坐标轴，或在右侧输入精确位置。
    </td>
    <td width="50%" valign="top">
      <a href="docs/code.png"><img src="docs/code.png" width="100%" alt="Sculta Studio · 脚本编辑器"></a>
      <br><strong>脚本编辑器</strong><br>
      高亮的那行代码记录了刚才的移动。改一个数字，回到视口看效果。
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/codex.png"><img src="docs/codex.png" width="100%" alt="Sculta Studio · Codex 对话"></a>
      <br><strong>Codex 对话</strong><br>
      在底部描述想改的地方。发送前，用输入框里的部件名核对选区。
    </td>
    <td width="50%" valign="top">
      <a href="docs/export.png"><img src="docs/export.png" width="100%" alt="Sculta Studio · 导出菜单"></a>
      <br><strong>导出菜单</strong><br>
      保存可编辑的源码，或把可见部件连同分组和材质导出为 GLB。
    </td>
  </tr>
</table>

### 一次移动，一行代码

1. 点击左上角项目名，打开「复古收音机」。
2. 在场景树搜索 `needle`，选中「指针」。把右侧的 **位置 X** 从 `68` 改为 `80`，按回车。
3. 点击右上角「代码」，滚动到底部。刚才的移动已经写进脚本。

```diff
+ needle = needle | move(12,0,0)
```

把 `12` 改成 `6`，按 `Ctrl + Enter`，指针就会移到 **X = 74 mm**。原来的建模步骤仍保留在上方。脚本可以放进 Git，一次移动在代码审查里也清晰可见。编译出错时，编辑器保留上一次成功的场景和待修改的代码。

<details>
<summary><strong>鼠标、快捷键和内置示例</strong></summary>

左键拖动旋转视角，右键拖动平移，滚轮缩放。双击部件聚焦。窄屏下，点视口两侧按钮展开场景树和属性面板。

| 操作 | 快捷键 |
| --- | --- |
| 选择、移动、旋转、缩放 | `V`、`G`、`R`、`S` |
| 聚焦所选部件、恢复全景 | `F`、`Home` |
| 复制、删除 | `Ctrl + D`、`Delete` |
| 撤销、重做 | `Ctrl + Z`、`Ctrl + Shift + Z` |
| 下载源码、应用脚本 | `Ctrl + S`、`Ctrl + Enter` |
| 保存或恢复版本 | `Ctrl + Shift + S` |

项目菜单里可以新建场景、打开本机的 `.sculta` 或 `.studio.json` 文件或切换示例。三个示例的源码都在仓库里。

| 示例源码 | 部件 | 适合体验 |
| --- | ---: | --- |
| [山麓小屋](examples/hill-lane.sculta) | 76 | 分组显隐、快捷操作和材质面板 |
| [小屋内饰](examples/interior.sculta) | 917 | 在[复杂场景](docs/interior.png)里查找、选择和聚焦部件 |
| [复古收音机](examples/radio.sculta) | 20 | 毫米级坐标和脚本编辑 |

</details>

## 自定义模型和参考图

在[本机编辑器](http://127.0.0.1:4173/)底部点击当前模式，选择 **OpenAI 兼容**。使用自定义接口无需安装 Codex CLI。

1. 选择 **Chat Completions** 或 **Responses**，填写服务商的 Base URL 和 API Key。无需认证的本机服务可以留空密钥。
2. 点击 **获取模型**，或手动输入模型 ID。需要看图时选支持图片输入的模型。确认面板底部的实际请求地址后，点 **保存并使用**。
3. 点图片按钮选文件，拖进窗口，或直接粘贴。相机按钮可以附上当前角度的场景截图。点缩略图预览，确认后按 `Enter` 发送。

| 服务 | Base URL 示例 |
| --- | --- |
| OpenAI | `https://api.openai.com/v1` |
| Ollama | `http://127.0.0.1:11434/v1` |
| LM Studio | `http://127.0.0.1:1234/v1` |

<table><tr>
<td width="50%"><a href="docs/models.png"><img src="docs/models.png" width="100%" alt="完整编辑器中的模型设置"></a><br><strong>选择协议、服务和模型</strong></td>
<td width="50%"><a href="docs/reference.png"><img src="docs/reference.png" width="100%" alt="编辑器底部的参考图和文字描述"></a><br><strong>附上场景截图和修改要求</strong></td>
</tr></table>

例如，附上家具照片，输入「在客厅右侧加一把图中的椅子，椅背、坐垫和椅腿分别建模」。模型根据参考图推测形状、比例与配色，实际尺寸需要你核对。每次最多 4 张 PNG、JPEG 或 WebP，每张不超过 10 MB，浏览器会将长边缩至 1536 像素以内并重新编码成 JPEG。

> [!IMPORTANT]
> 获取模型列表只访问 `/models`。发送建模请求会将**完整脚本、选中部件名、描述和本次参考图**通过本机后台提交给所选服务，可能产生费用。首次纯文字发送及每次带图发送都要确认。只使用可信服务，公网地址需要 HTTPS。Studio 记住地址、协议和模型 ID，密钥只在当前页面使用，刷新后重新输入。密钥和图片都不会写入项目文件。

接入的模型需要能按提示返回 JSON 修改。编辑器只应用能准确匹配且通过本地编译的修改，可用 `Ctrl + Z` 撤销。失败时保留输入和参考图。在线试玩版不提供模型接入。

## 接入 Codex

选中一个部件，底部会显示它的名字。你可以直接描述要保留的细节和想做的改动。

> 只把选中的坐垫改成芥末黄，保留原来的尺寸和位置。

如需使用，安装并登录 [Codex CLI](https://github.com/openai/codex)，再从能运行 `codex` 的终端启动 Studio。

```sh
npm install -g @openai/codex
codex login
codex login status
```

按 `Enter` 发送，`Shift + Enter` 换行。Codex 返回的修改通过匹配检查和本地编译后才会应用，可以撤销。每次请求使用当前脚本作为上下文，历史对话仅供本页回看。

> [!IMPORTANT]
> 首次纯文字发送和每次带图发送会弹窗确认。每次主动发送都会通过 CLI 向模型服务提交**完整脚本、所选部件名、描述和本次参考图**，可能计入账号用量。请勿发送敏感内容。

<details>
<summary><strong>连接排查与本机服务</strong></summary>

- 点击底部的模式名 → Codex CLI → 重新检测。检测只运行 `codex login status`。若未发现 CLI，可将环境变量 `CODEX_BIN` 指向原生 `codex` 或 `codex.exe` 的绝对路径，再启动服务。无需把密钥写入仓库。已在 Windows 上用 Codex CLI 0.171.0 验证。
- [本机接口](server/codex.ts)由 Vite 开发和预览服务提供。请使用 `127.0.0.1`，不要转发给局域网或公网。单独托管 `dist/` 不提供 Codex 接口。
- 接口校验来源和输入长度，一次处理一个请求，120 秒超时。CLI 在临时目录运行只读会话，忽略用户配置，禁用 shell 工具、插件、应用和网页搜索。请在保存前检查生成结果。

</details>

## 保存和导出

| 接下来想做什么 | 在编辑器里怎么选 |
| --- | --- |
| 换浏览器或从试玩版带回本机 | 选择 **Studio 项目**，在另一端打开 `.studio.json`。保留源码、变换、材质和显隐，不含版本库和对话记录。 |
| 分享图片 | 选择 **场景图片** 或 **透明 PNG**。沿当前视角自动框住所有可见部件，输出 2400 × 1800 图片，去掉网格、选框和操作手柄。 |
| 用 Git 管理脚本 | 用 `Ctrl + S` 保存 **.sculta**。源码包含隐藏的部件，重新打开时全部可见。 |
| 到 Blender 里继续制作 | 导出 **GLB**，在 Blender 中选「文件 → 导入 → glTF 2.0」，切换到材质预览查看颜色。 |
| 交换网格或准备打印 | 选择 **OBJ、STL、3MF 或 STEP**。STEP 为多面体数据，打印前请检查单位、相交和壁厚。 |

模型文件只导出可见部件。点项目名 → **我的项目** 可以搜索、切换或另存副本。按 `Ctrl + Shift + S` 保存命名版本，恢复时会自动备份当前进度。每个项目保留最近 20 个自动备份，命名版本由你手动删除。撤销最多 50 步，切换项目会重置撤销记录。

项目库保存在当前浏览器的 IndexedDB 中。网页版和本机版各有各的项目库。清理站点数据或结束隐私浏览可能丢失存档，**重要作品请额外下载项目文件**。

## 参与开发

欢迎[反馈问题](https://github.com/SakuraChiyo0v0/sculta-studio/issues)或提交拉取请求。报告显示或导出问题时，附上浏览器版本、最小可复现脚本和预期效果，会更容易定位。

<details>
<summary><strong>代码结构、已知限制与测试命令</strong></summary>

- [Sculta 0.4.7](src/engine/compile.ts) 在独立的浏览器工作线程中用 WebAssembly 严格编译，限时 30 秒。大场景可能需要较多内存。
- [Three.js 视口](src/viewport.ts)把 GLB 转回脚本单位和 Z 向上坐标。位置取部件包围盒中心。重新应用脚本后，当前几何体成为旋转和缩放的新基准。
- [脚本生成器](src/scene.ts)在原文末尾追加变换和材质语句。引用该部件的早期表达式不会随之重算。需要联动时请直接改原表达式。
- 目前支持普通命名网格。同一名称下的阵列按一个部件处理。暂不支持直接编辑 `inst()` 实例、网格顶点或从 GLB 反推源码。材质面板提供单色覆盖，复杂材质建议在脚本中修改。

运行 `npm run dev` 打开 [127.0.0.1:5173](http://127.0.0.1:5173/)。开发端口和预览端口的浏览器存档相互独立。

```sh
npm test
npm run build
npx playwright install chromium
npm run test:ui
npm run build:play
npm run test:play
```

单元测试用真实 WASM 检查示例、模型输出、变换和颜色回读、错误恢复及脚本补丁。浏览器测试临时使用 5188 端口，覆盖选择、拖动、撤销、导出、移动布局和接口来源检查。设置 `PW_CHANNEL=chrome` 可使用已安装的 Chrome。测试在本机模拟模型服务，不调用外部付费模型。

`build:play` 生成纯静态的 `site/`，使用相对资源路径并移除本机 CLI 请求。用 `test:play` 在子路径下验证网页或设置 `PLAYGROUND_URL` 测试已发布的地址。

</details>

## 许可与致谢

Copyright © 2026 SakuraChiyo0v0 and contributors. 源码和原创示例采用 [GPL-3.0-or-later](LICENSE)，可按 GNU GPL 第 3 版或任何后续版本使用、修改和分发。项目按现状提供，不附带担保。

感谢 [Sculta](https://github.com/wrong-nebula/sculta)、[Three.js](https://threejs.org/)、[React](https://react.dev/) 和 [Lucide](https://lucide.dev/)。第三方依赖保留各自的许可。Sculta Studio 是独立的社区项目，与 Sculta 和 OpenAI 官方无隶属关系。
