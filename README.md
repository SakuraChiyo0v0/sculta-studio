# Sculta Studio

A local 3D editor for [Sculta](https://github.com/wrong-nebula/sculta). Pick and transform parts in Three.js, edit the same scene as Sculta-Pipe, or ask the optional Codex CLI to change the script. The interface is in Chinese.

在浏览器里搭一座小屋。可以用鼠标挪动窗户，打开代码看它变成了什么，也可以让 Codex 在庭院里添一张长椅。

![山麓小屋在 Sculta Studio 中的实际编辑界面](docs/studio.png)

## 在本机运行

需要 **Node.js 22.13 或更新版本**、npm 和支持 WebGL 2 的浏览器。建议用 Node.js 24。首次安装依赖需要网络。

```sh
git clone https://github.com/SakuraChiyo0v0/sculta-studio.git
cd sculta-studio
npm ci
npm run build
npm start
```

打开 [127.0.0.1:4173](http://127.0.0.1:4173/)。开发时可直接运行 `npm run dev`，打开 [127.0.0.1:5173](http://127.0.0.1:5173/)。两个端口的浏览器存档相互独立。

### 第一次使用

1. 左键拖动旋转，右键平移，滚轮缩放。点击模型或左侧场景树选择部件。双击聚焦，按 `Home` 回到全景。
2. 按 `G` 后拖动彩色坐标轴移动部件。也可以在右侧输入坐标、旋转角和比例，调整颜色、粗糙度和金属度。按 `V` 切回选择。
3. 在默认示例里点「把屋顶换成樱花粉」和「院子里种一棵樱花树」。这两个快捷操作在本地执行，无需 Codex。
4. 打开「代码」查看包含当前修改的脚本。`Ctrl + Enter` 编译并应用。语法或几何计算失败时，保留原场景和待修改的代码。
5. 点击左上角项目名，新建、重命名、导入 `.sculta` 或切换示例。窄屏可点左右两侧的面板按钮。

| 示例 | 部件数 | 可以试试 |
| --- | ---: | --- |
| [山麓小屋](examples/hill-lane.sculta) | 76 | 改陶瓦、隐藏屋顶分组、给门换颜色 |
| [小屋内饰](examples/interior.sculta) | 917 | 在客厅挑一块坐垫，或从上方查看家具布局 |
| [复古收音机](examples/radio.sculta) | 20 | 用毫米调整旋钮或机身，观察圆角 |

![室内剖面与独立选中的坐垫](docs/interior.png)

### 保存和导出

- 自动保存仅保留当前浏览器、当前地址的**最近一个场景**。切换项目会覆盖该存档。撤销记录最多 50 步，仅在当前页面有效。重要作品请用 `Ctrl + S` 下载源码。
- **Sculta 源码**包含全部部件和已提交的编辑。显隐状态仅用于当前视口和模型导出。重新打开源码时所有部件可见。
- **GLB** 保留分组和材质。在 Blender 里选择「文件 → 导入 → glTF 2.0」，按小键盘 `.` 聚焦选中的物体，切到「材质预览」查看颜色。
- 也可导出 **OBJ、STL、3MF、STEP**。模型文件只包含可见部件。STEP 为多面体数据。打印前请自行检查单位、实体相交和壁厚。

| 快捷键 | 操作 |
| --- | --- |
| `V` / `G` / `R` / `S` | 选择 / 移动 / 旋转 / 缩放 |
| `F` / `Home` | 聚焦部件 / 恢复视角 |
| `Ctrl + D` / `Delete` | 复制 / 删除部件 |
| `Ctrl + Z` / `Ctrl + Shift + Z` | 撤销 / 重做 |
| `Ctrl + S` / `Ctrl + Enter` | 下载源码 / 应用编辑器中的脚本 |

### 可选的 Codex 对话

基础建模和导出在本机运行。需要自由描述修改时，安装并登录 [Codex CLI](https://github.com/openai/codex)，再从能运行该命令的终端启动 Studio。已在 Windows 上用 Codex CLI 0.171.0 验证。

```sh
npm install -g @openai/codex
codex login
codex login status
```

若无法自动发现 CLI，可将环境变量 `CODEX_BIN` 设为原生 `codex` 或 `codex.exe` 的绝对路径，再启动服务。无需把密钥写进项目。点击输入框下方的状态按钮可刷新连接状态。

选中部件，在输入框写「把选中的门涂成深绿色，保留原来的尺寸」，按 Enter 发送。Shift + Enter 换行。每次请求以当前脚本为上下文，对话记录仅供本页回看。

**隐私与用量**　首次发送会弹窗确认。确认后，本次页面会话中每次主动发送都会通过本机 CLI 向模型服务提交完整脚本、选中部件名和描述，可能计入账号用量。请勿提交敏感内容。连接检测只运行 `codex login status`。

服务仅供单人在本机使用，请使用 `127.0.0.1` 地址，勿向公网或局域网转发。请求有来源检查、长度限制、单请求并发限制和 120 秒超时。CLI 在临时目录中以只读、临时会话运行，忽略用户配置，禁用 shell 工具、插件、应用和网页搜索。模型返回文本替换建议，服务检查匹配唯一性，浏览器编译成功后应用。修改可撤销。静态托管 `dist/` 时没有本机 CLI 接口。

## 工作方式与边界

- [建模引擎](src/engine/compile.ts)使用 Sculta 0.4.7。每次评估都在独立的 Web Worker 中严格编译，限时 30 秒。大场景可能需要较多内存。
- [视口](src/viewport.ts)把 GLB 转回脚本单位和 Z 向上坐标。位置以部件包围盒中心为原点。旋转与缩放相对于最近一次编译的几何体。重新应用脚本会把变换写入几何体并建立新的编辑基准。
- [脚本生成](src/scene.ts)保留原文，在末尾追加变换和材质语句。手动移动会作用于最终部件，引用它的早期表达式不会随之重算。需要联动时请直接改原表达式。
- 首版支持普通命名网格。一个名称下的阵列作为一个部件编辑。暂不支持直接编辑 `inst()` 实例、网格顶点或导入 GLB 反推源码。材质面板提供单色覆盖，复杂材质建议在脚本中修改。
- [Codex 接口](server/codex.ts)通过 Vite 的本机开发和预览服务提供。模型生成的代码可能与预期不同，请检查结果。

## 开发与测试

```sh
npm test
npm run build
npx playwright install chromium
npm run test:ui
```

单元测试使用真实 WASM，检查三个示例、各格式输出、坐标和颜色回读、错误处理和脚本补丁。浏览器测试会在 5188 端口临时启动构建产物，覆盖视口选择、拖动、撤销、脚本失败恢复、导出、移动布局和接口来源检查。可设置 `PW_CHANNEL=chrome` 使用本机 Chrome。自动化测试不会向模型服务发送脚本。

## 许可

Copyright © 2026 SakuraChiyo0v0 and contributors.

本仓库的源码和原创示例以 **GPL-3.0-or-later** 发布，可按 GNU GPL 第 3 版或任何后续版本使用、修改与分发，详见 [LICENSE](LICENSE)。项目按现状提供，不附带担保。

这是独立的社区项目，与 Sculta 和 OpenAI 官方无隶属关系。感谢 [Sculta](https://github.com/wrong-nebula/sculta)（GPL-3.0-or-later）、[Three.js](https://threejs.org/)（MIT）、[React](https://react.dev/)（MIT）和 [Lucide](https://lucide.dev/)（ISC 与 MIT）。第三方依赖保留各自的许可。
