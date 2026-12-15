<h1 align="center"><img src="public/mark.svg" width="34" height="34" alt=""> Sculta Studio</h1>

<p align="center">
  <strong>Move a part in 3D. Open the script and see the line you just wrote.</strong><br>
  An open-source visual editor for <a href="https://github.com/wrong-nebula/sculta">Sculta</a>. Model and export locally in your browser, with optional visual references, Codex or your own compatible model.
</p>

<p align="center">
  <a href="https://sakurachiyo0v0.github.io/sculta-studio/"><strong>Try it online ↗</strong></a> ·
  <a href="#quick-start">Install</a> ·
  <a href="#editor-tour">Tour</a> ·
  <a href="#custom-models-and-reference-images">Models &amp; images</a> ·
  <a href="#connect-codex">Codex</a> ·
  <a href="#save-and-export">Export</a> ·
  <a href="README.md">简体中文</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/studio.png">
    <img src="docs/editor.webp" width="100%" alt="Sculta Studio with the scene tree, interactive 3D viewport, transform and material inspector, local shortcuts and Codex composer.">
  </picture>
  <br>
  <sub>Live editor capture · Recolor, add parts, orbit and undo · <a href="docs/studio.png">Still screenshot</a></sub>
</p>

## Quick start

**[Open the playground →](https://sakurachiyo0v0.github.io/sculta-studio/)** No install or account required. Build, edit scripts and export in the browser. Click **本地指令** for built-in commands or paste **把屋顶换成樱花粉，院子里加一棵樱花树** to try both edits at once. Commands run on your device. Free-form prompts and image inputs require the [local editor](#custom-models-and-reference-images).

### Run locally

Use **Node.js 22.13+** (24 recommended), npm and a browser with WebGL 2. The first install requires internet access.

```sh
git clone https://github.com/SakuraChiyo0v0/sculta-studio.git
cd sculta-studio
npm ci
npm run build
npm start
```

Open [**127.0.0.1:4173**](http://127.0.0.1:4173/). The **interface is in Chinese**. The editor opens with an editable scene. You can start without an account or API key.

**Materials and lighting in the local build.** Try six materials in **属性** (Properties), then switch to **环境** (Environment) for daylight, sunset, soft studio lighting or dusk. Adjust exposure, direction, shadows and the background. Use local Studio project files to retain lighting settings. The current hosted playground does not preserve those settings. GLB carries surface materials. Lighting affects previews and images.

**Try the demo.** Click the two shortcuts below the viewport, **把屋顶换成樱花粉** (pink roof) and **院子里种一棵樱花树** (add a cherry tree). Drag to orbit, then press `Ctrl + Z` twice to undo. Both shortcuts run locally without AI.

## Editor tour

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/transform.png"><img src="docs/transform.png" width="100%" alt="Sculta Studio · Transform controls"></a>
      <br><strong>Transform controls</strong><br>
      Pick a part in the scene tree, then drag an axis or enter exact coordinates in the inspector.
    </td>
    <td width="50%" valign="top">
      <a href="docs/code.png"><img src="docs/code.png" width="100%" alt="Sculta Studio · Script editor"></a>
      <br><strong>Script editor</strong><br>
      See the line Studio added. Edit it and apply the script to rebuild the viewport.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/codex.png"><img src="docs/codex.png" width="100%" alt="Sculta Studio · Codex prompt"></a>
      <br><strong>Codex prompt</strong><br>
      The composer shows the selected part. Describe a change before sending it to Codex.
    </td>
    <td width="50%" valign="top">
      <a href="docs/export.png"><img src="docs/export.png" width="100%" alt="Sculta Studio · Export menu"></a>
      <br><strong>Export menu</strong><br>
      Save editable source, send a GLB to Blender, or choose one of four other model formats.
    </td>
  </tr>
</table>

### From a visual edit to a one-line diff

1. Open the project menu at the top left and choose **复古收音机**.
2. Search for `needle` in the scene tree and select **指针**. Change **位置 X** from `68` to `80` and press Enter.
3. Open **代码** at the top right and scroll to the end. Studio has appended the move to the original script.

```diff
+ needle = needle | move(12,0,0)
```

Change `12` to `6` and press `Ctrl + Enter`. The inspector now reads **X = 74 mm**. Save the script in Git to review the change. If a script fails to compile, the editor keeps the last working scene and your draft.

<details>
<summary><strong>Controls and example scripts</strong></summary>

Drag to orbit, right-drag to pan and scroll to zoom. Double-click to focus. On narrow screens the buttons on either side of the viewport open the panels.

| Action | Keys |
| --- | --- |
| Select, move, rotate, scale | `V`, `G`, `R`, `S` |
| Focus, reset view | `F`, `Home` |
| Duplicate, delete | `Ctrl + D`, `Delete` |
| Undo, redo | `Ctrl + Z`, `Ctrl + Shift + Z` |
| Download source, apply script | `Ctrl + S`, `Ctrl + Enter` |
| Save or restore versions | `Ctrl + Shift + S` |

Use the project menu to start a scene, open a local `.sculta` or `.studio.json` file or switch examples.

| Script | Parts | Try |
| --- | ---: | --- |
| [山麓小屋 · Hill Lane](examples/hill-lane.sculta) | 76 | Toggle groups, use shortcuts and edit materials |
| [小屋内饰 · Interior](examples/interior.sculta) | 917 | Find and focus a part in a [busy scene](docs/interior.png) |
| [复古收音机 · Radio](examples/radio.sculta) | 20 | Set precise coordinates in millimeters |

</details>

## Custom models and reference images

In the [local editor](http://127.0.0.1:4173/), click the mode at the bottom and choose **OpenAI 兼容**. Custom endpoints work without Codex CLI.

1. Choose **Chat Completions** or **Responses** and enter your provider’s Base URL and API key. Leave the key empty for a local service without authentication.
2. Click **获取模型** to list models or enter a model ID manually. Choose a vision model for images. Check the displayed endpoint and click **保存并使用**.
3. Use the image button, drag files into the window or paste from the clipboard. The camera button captures the scene from the current angle. Click a thumbnail to preview it, then press `Enter` to send.

| Service | Example Base URL |
| --- | --- |
| OpenAI | `https://api.openai.com/v1` |
| Ollama | `http://127.0.0.1:11434/v1` |
| LM Studio | `http://127.0.0.1:1234/v1` |

<table><tr>
<td width="50%"><a href="docs/models.png"><img src="docs/models.png" width="100%" alt="Model settings over the full editor"></a><br><strong>Pick a protocol, endpoint and model</strong></td>
<td width="50%"><a href="docs/reference.png"><img src="docs/reference.png" width="100%" alt="Reference image and prompt inside the editor"></a><br><strong>Attach a scene snapshot to a prompt</strong></td>
</tr></table>

Try attaching a photo and asking “Place a chair like this on the right of the living room. Make the backrest, cushion and legs separate parts.” The model estimates shapes, proportions and colors. Verify dimensions yourself. Attach up to four PNG, JPEG or WebP images, 10 MB each. The browser limits the long edge to 1536 pixels and re-encodes the pixels as JPEG.

> [!IMPORTANT]
> Model discovery only calls `/models`. Sending a modeling request passes **the complete script, selected part name, prompt and attached images** through your local server to the chosen service. Usage charges may apply. Studio asks before the first text request and every image request. Use trusted providers and HTTPS for public endpoints. Studio remembers the URL, protocol and model ID. Re-enter your key after a reload. Keys and images stay out of project files.

The model must follow instructions to return JSON edits. Only unambiguous changes that compile locally are applied. Undo with `Ctrl + Z`. Failed requests retain the draft and images. The public playground has no model connection.

## Connect Codex

The composer labels the selected part. Try a request like this.

> Change only the selected cushion to mustard yellow. Keep its size and position.

Install and sign in to [Codex CLI](https://github.com/openai/codex). Start Studio from a terminal where `codex` is available.

```sh
npm install -g @openai/codex
codex login
codex login status
```

Press `Enter` to send or `Shift + Enter` for a new line. Studio checks each replacement and compiles the result locally before applying it. You can undo the change. Each request uses the current script as context. Conversation history is for on-screen reference only.

> [!IMPORTANT]
> Studio asks before the first text request and every image request. Each message submits **the full script, selected part name, request and any attached references** to the model service through your CLI. Account usage may apply. Keep sensitive material out of the script and prompt.

<details>
<summary><strong>Connection and local service details</strong></summary>

- Choose the current mode → Codex CLI → 重新检测 to rerun `codex login status`. If detection fails, set `CODEX_BIN` to the absolute path of the native `codex` or `codex.exe` executable and restart Studio. Keep credentials out of the repository. Tested with Codex CLI 0.171.0 on Windows.
- Vite runs the [local endpoint](server/codex.ts) in development and preview. Use `127.0.0.1` and keep the service off public and shared networks. Serving only the static `dist/` directory omits the CLI endpoint.
- The endpoint checks origin and input size, handles one request at a time and times out after 120 seconds. The CLI runs in a temporary directory with a read-only sandbox, ignoring user configuration and disabling shell tools, apps, plugins and web search. Review generated changes before saving.

</details>

## Save and export

| Goal | Choose **导出** (Export) |
| --- | --- |
| Move between browsers or from the playground to your computer | **Studio 项目** saves a `.studio.json` file with source, transforms, materials and visibility. It excludes versions and conversations. |
| Share a picture | **场景图片** or **透明 PNG** frames all visible parts from the current angle at 2400 × 1800 without grid, outlines or handles. |
| Track a script in Git | **.sculta** (`Ctrl + S`) includes hidden parts. Reopening shows every part. |
| Continue in Blender | **GLB** preserves groups and materials. Use File → Import → glTF 2.0, then switch to Material Preview. |
| Exchange geometry or prepare for print | **OBJ, STL, 3MF or STEP**. STEP contains faceted geometry. Check units, intersections and wall thickness before printing. |

Only visible parts appear in model exports. Click the project name → **我的项目** to find, switch or duplicate projects. Press `Ctrl + Shift + S` to name a version. Restoring one backs up your current work first. Each project retains the latest 20 automatic snapshots and every named version until you remove it. The 50-step undo history resets when switching projects.

Projects live in IndexedDB in your current browser. The playground and local server have separate libraries. Clearing site data or leaving private browsing can remove these saves. **Download a project file for any work you want to keep.**

## Contributing

[Report an issue](https://github.com/SakuraChiyo0v0/sculta-studio/issues) or send a pull request. For rendering or export issues, include your browser version, a minimal script and the expected result.

<details>
<summary><strong>Implementation, limits and tests</strong></summary>

- [Sculta 0.4.7](src/engine/compile.ts) runs strict WebAssembly compilation in a dedicated worker with a 30-second timeout. Large scenes may require substantial memory.
- The [Three.js viewport](src/viewport.ts) converts GLB geometry back to the script's units and Z-up coordinates. Position is the bounding box center. Applying a script sets a new baseline for rotation and scale.
- The [source generator](src/scene.ts) appends transforms and material changes to the original script. Edit earlier expressions directly to update dependent geometry.
- Studio supports named meshes and treats an array under one name as a single part. Direct editing of `inst()` instances, vertex editing and reconstructing source from GLB are unsupported. Use the script for complex materials.

Run `npm run dev` and open [127.0.0.1:5173](http://127.0.0.1:5173/). Development and preview ports have separate browser storage.

```sh
npm test
npm run build
npx playwright install chromium
npm run test:ui
npm run build:play
npm run test:play
```

The unit tests run real WASM. Browser tests temporarily use port 5188. Set `PW_CHANNEL=chrome` to use installed Chrome. The tests use a local mock provider and never contact a paid model.

`build:play` creates a static `site/` directory with relative asset URLs and no CLI requests. Use `test:play` to verify a subdirectory deployment or set `PLAYGROUND_URL` to check an existing site.

</details>

## License and credits

Copyright © 2026 SakuraChiyo0v0 and contributors. The code and original examples are distributed under [GPL-3.0-or-later](LICENSE), without warranty.

Built with [Sculta](https://github.com/wrong-nebula/sculta), [Three.js](https://threejs.org/), [React](https://react.dev/) and [Lucide](https://lucide.dev/). Third-party dependencies retain their own licenses. This independent community project is unaffiliated with Sculta and OpenAI.
