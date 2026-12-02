> **Local UI revision / 本地界面修改版：** Start with [README_LILY_UI.md](README_LILY_UI.md) for the current interface, local preview and validation record. The upstream introduction below describes an earlier interface. / 当前操作与验证请看新说明；下方为上游旧版介绍。


<p align="center">
  <img src="assets/wer-christmas-ui/logo_sunset.png" alt="The Loudest WER! logo" width="300">
</p>

<h1 align="center">The Loudest WER!</h1>
<p align="center"><strong>A little room, a little band.</strong><br>像素宠物音乐工作室 · Desktop-first browser experience</p>

<p align="center">
  <a href="#website-introduction">Website / 网站</a> ·
  <a href="#run-locally">Run locally / 本地运行</a> ·
  <a href="#team-collaboration">Team / 团队协作</a> ·
  <a href="#replaceable-assets">Assets / 替换素材</a>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/sd5913/The-Loudest-WER-/b1f292635bf01d6c31f4baafb37150419b0364b3/docs/images/operation-guide/home-annotated.jpg" alt="Annotated Home page showing navigation, the interactive pet room, and three quick actions">
</p>
<p align="center"><sub>Home preview · ① Page navigation　② Interactive room and pets　③ Quick actions</sub></p>

<a id="website-introduction"></a>
## Website introduction · 网站介绍

The Loudest WER! is a desktop-first pixel-pet music playground. Meet the **White Cat**, **Orange Cat**, and **Mystery Cat**, create a pet from a photo, and arrange a song together. The prototype runs in a browser without a build step or account.

The Loudest WER! 是一款桌面优先的像素宠物音乐网页。认识**白猫、橘猫和神秘猫**，上传照片创建宠物，再和宠物一起编曲。初版可直接在浏览器运行，无需构建项目或注册账号。

### Explore the website · 浏览网站

| Page / 页面 | What you can do / 页面功能 |
|---|---|
| **Home · 首页** | Switch between **Sunset · 黄昏** and **Night · 夜晚**, click or drag the three cats, and use the quick links to open other pages. / 切换黄昏与夜晚，点击或拖动三只猫，并通过快捷入口进入其他页面。 |
| **My Pets · 我的宠物** | Create a pixel-style pet preview from a photo, record or upload a short voice, and choose built-in pets. / 上传照片生成像素预览、录制或上传短声音，并选择内置宠物。 |
| **Music Studio · 音乐工作室** | Choose pets and sounds, adjust **Volume, Pitch, Rhythm, Repeat**, use music templates, and play or pause a composition. / 选择宠物和叫声，调节音量、音高、节奏与重复，套用音乐模板并播放或暂停。 |
| **Pet voice previews / ??????** | In AI Generate, tap Gray Cat, White Cat, or Dachshund to hear its demo in the shared player. / ? AI Generate ??????????????????????? |
| **My Collection · 我的收藏** | Reopen or remove compositions saved in this browser. / 打开或移除此浏览器中保存的合奏。 |
| **Gallery · 角色与声音展示** | Browse the project's pet characters and example sounds. / 浏览项目角色和示例声音。 |

Photo processing creates a pixelated visual preview; it is not AI cutout or background removal. Pet profiles and saved music stay in the current browser and do not sync between devices.

照片处理是像素化视觉预览，不是 AI 抠图或背景移除。宠物资料和音乐保存在当前浏览器，不会自动同步到其他设备。

<a id="run-locally"></a>
## Run locally · 本地运行

Open the project root—the folder containing `index.html` and `assets/`—in VS Code. Choose **Terminal → New Terminal**, then run the command for your system:

在 VS Code 打开项目根目录（其中有 `index.html` 和 `assets/`），选择 **Terminal → New Terminal（新建终端）**，再运行对应系统的命令：

**macOS**
```sh
python3 -m http.server 8000
```

**Windows · PowerShell / Windows Terminal**
```powershell
py -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/) in the same computer's browser. Keep the terminal open while previewing; press **Ctrl + C** to stop the server. If port 8000 is busy, change `8000` to `8001` in the command and open [http://localhost:8001/](http://localhost:8001/).

在同一台电脑的浏览器打开 [http://localhost:8000/](http://localhost:8000/)。预览时保持终端开启；按 **Ctrl + C** 停止服务。如果 8000 端口被占用，将命令中的 `8000` 改为 `8001`，并打开 [http://localhost:8001/](http://localhost:8001/)。

Click **Play together** once the first time you play audio to enable browser sound. No separate asset pack is needed: clone or download the complete project and keep the `assets/` folder in place.

第一次播放时点击一次 **Play together（一起演奏）**以启用浏览器音频。素材不需要单独安装：克隆或下载完整项目并保留 `assets/` 文件夹即可。

<a id="team-collaboration"></a>
## Team collaboration · 团队协作

Open the [team repository](https://github.com/sd5913/The-Loudest-WER-). For ongoing work, clone it in VS Code and select **your own branch** before editing. A ZIP download is suitable for viewing, but not for syncing contributions.

打开[团队仓库](https://github.com/sd5913/The-Loudest-WER-)。需要持续协作时，在 VS Code 克隆仓库并先切换到**自己的分支**再修改。下载 ZIP 适合查看项目，不适合持续同步协作内容。

<p align="center">
  <img src="https://raw.githubusercontent.com/sd5913/The-Loudest-WER-/b1f292635bf01d6c31f4baafb37150419b0364b3/docs/images/operation-guide/team-workflow.png" alt="Team workflow: clone the repository, work on a personal branch, preview, push, open a Pull Request, and merge after review" width="680">
</p>

1. **Clone and branch · 克隆并切换分支:** In VS Code, choose **Git: Clone**, paste the [repository URL](https://github.com/sd5913/The-Loudest-WER-.git), choose a local folder, then switch to your own branch. Git must be installed; sign in when VS Code prompts you.
2. **Edit and preview · 修改并预览:** Make a focused change and run the site locally using the steps above. Check the interaction and review the changed files in VS Code **Source Control**.
3. **Commit and push · 提交并推送:** Commit your changes and Push / Sync to your own branch. Do not push directly to `main`.
4. **Pull Request · 发起合并请求:** On GitHub, open a Pull Request targeting `main`. After review, merge it according to the repository's permissions; teammates can then update from `main`.

在 VS Code 选择 **Git: Clone**，粘贴[仓库地址](https://github.com/sd5913/The-Loudest-WER-.git)，选好本地文件夹后切换到自己的分支。完成修改并本地预览后，在 **Source Control（源代码管理）**检查变更，Commit 并 Push / Sync 到自己的分支；不要直接推送到 `main`。最后在 GitHub 创建目标为 `main` 的 Pull Request，检查后按仓库权限合并。

<a id="replaceable-assets"></a>
## Replaceable assets · 替换素材

Replace files in place where possible: keep the filename, folder, format, image ratio, and transparent canvas so the page can still find the asset and overlays remain aligned. Back up the original, refresh the browser after replacement, then commit and push the change on your own branch.

尽量在原位置替换素材，并保留文件名、目录、格式、图片比例和透明画布，避免页面找不到文件或图层错位。先备份原文件，替换后刷新浏览器检查，再在自己的分支提交并推送。

| Asset / 素材 | Location / 位置 | Note / 注意事项 |
|---|---|---|
| Home backgrounds / 首页背景 | `assets/backgrounds/home-sunset.png`, `home-night.png` | Keep the original ratio; the computer is part of the background. / 保持原图比例；电脑已包含在背景图中。 |
| Home cats / 首页猫咪 | Matching transparent PNGs in `assets/pets/`; Night files include `-night`. / `assets/pets/` 对应透明 PNG；夜晚版本文件名带 `-night`。 | Keep canvas and subject placement similar. / 保持画布和主体位置相近。 |
| Stage scenes / 工作室场景 | `assets/backgrounds/` and `stages.js` | Replace an existing PNG, or add a new PNG and one entry in `stages.js`. The Studio “Add Scene” button saves personal images only in the current browser. / 可原位替换 PNG；新增团队场景需添加 PNG 并在 `stages.js` 登记。页面上传的个人场景仅保存在当前浏览器。 |
| Example sounds / 示例声音 | WAV files in `assets/sounds/` | Keep WAV format and filenames. / 保持 WAV 格式和文件名。 |
| Home logo and buttons / 首页 Logo 与按钮 | `assets/wer-christmas-ui/` | Keep transparent edges; button canvas is 300 × 100 px. / 保留透明边缘；按钮画布为 300 × 100 像素。 |

## Code map · 代码位置

| Files / 文件 | Used for / 对应功能 |
|---|---|
| `index.html`, `home.js`, `experience.css` | Home page and interactions / 首页与互动 |
| `pets.html`, `pets.js`, `pet-art.js`, `store.js` | Pet creation, voice input, adoption / 创建宠物、声音输入与领养 |
| `studio.html`, `app.js` | Music editor and playback / 音乐编辑与播放 |
| `collection.html`, `collection.js`, `store.js` | Saved music / 已保存音乐 |
| `theme.js`, `style.css`, `pixel-ui.css` | Shared themes and visual system / 全站主题与视觉样式 |

## Guides · 详细说明

- [Website Function Guide · 网站功能说明 (Word)](docs/WEBSITE_GUIDE.md) — page controls and feature walkthrough / 页面控件与功能说明
- [Team Collaboration and Asset Guide · 团队协作与素材替换说明 (Word)](docs/TEAM_GUIDE.md) — GitHub, VS Code, local preview, and asset replacement / GitHub、VS Code、本地预览和素材替换
- [Product specification · 产品功能文档](SPEC.md)

## Saving and sharing · 保存与分享

Music, adopted pets, and custom pet details are stored in this browser only. **Share** copies a local studio URL; it does not upload a song or create a public link. This prototype has no account system, cloud sync, or server-side storage.

音乐、领养宠物和自定义资料仅保存在当前浏览器。**Share（分享）**复制本地工作室网址，不会上传歌曲或生成公开链接。本初版没有账号系统、云端同步或服务器存储。


## 每周进度 &成员贡献 &主要修改

**WEEK1:**

· Youxiu 负责更新任务栏和项目进度。✅️

· Wang Yuanyuan 负责在合并前试着运行一下（因为两台以上设备都运行成功保险一些），确认没有影响正常使用的大问题；小 bug 后面可以一起调整。✅️

· Tao Xinyan 负责根据实际开发进度更新 README，让大家打开仓库就能看到每周进度、成员贡献和主要修改。✅️

· Huang Yuting 负责记录每周讨论的决定和待解决问题。✅️

**WEEK2:**

· Huang Yuting 线上部署可用网站+增加声音界面。✅️

· Youxiu 贴合我们风格的乐器资产（像素的架子鼓、大提琴，小提琴，唢呐，等等）-需要独立且透明的资产。✅️

· Tao Xinyan 给2-5只宠物做成透明背景的动态在唱歌的gif。✅️

· Wang Yuanyuan 生成2-5条简短的音效用于网站自带的声音。✅️

**WEEK3:**

老师反馈内容to do list：✅️

1.接入API，11lab

2.新手入门和可编辑

3.乐器放到进阶

4.增加loop，音乐小结

5.需要移动长度

· You Xiu：把乐器加入进阶部分。✅️

· Wang Yuanyuan：加入API+生成pet声音样本。✅️

· Huang Yuting：更新小段节奏页面。✅️

· Tao Xinyan：宠物视频反应。✅️

**WEEK4:**

· 界面与操作流程优化-Huang Yuting：✅️

全站仅保留英文，精简首页两侧文字和重复入口，放大主体画面；

电脑附近增加简短引导；宠物改为直接拖动；调音台增加宠物快速切换；小节设置移到音轨区；

放大调节控件；删除重复的“一键生成合奏"按钮。

交付：一版可操作的新版界面，完成主要页面和交互修改。

· 音乐功能修复与声音保存-You Xiu：✅️

同步版本，排查替换乐器后无声问题；确认音源可用及授权并且记录；检查音高、节奏、音量、循环和同步；

验证两条声音路径——宠物创建时录音／上传、Studio内录音／上传—保存后能否恢复可播放的音源和模板；

声音保存问题的修复，或明确的限制及提示需求。

· 场景完善与试玩准备-Wang Yuanyuan：✅️

完善公园、海滨、演播厅／舞台背景和缩略图；配合舞台圆形场景按钮检查切换效果；

准备无指导试玩任务和记录表，联系参与者可接入的场景素材+试玩任务、记录表与参与安排，验证ElevenLabs相关接口是否支持需要的参考音频输入。


· 角色完善与AI采样可行性验证-Tao Xinyan：✅️

完善2-3只宠物及待机／演奏状态；以及能否保留宠物声音特征；

登记角色素材来源角色素材包+简短可行性结论：实际试了什么、结果如何、建议保留还是移除该功能。

**WEEK5:**

·  Huang Yuting 唱片播放器与界面

制作唱片旋转、猫狗弹出动效，接入作品播放；完善录音试听和裁剪入口。

·  Youxiu 音乐与声音功能

完善乐器替换，音乐试听、裁剪、编曲、保存重开（需要结合之前课上说的那个功能看看是否能成功保存用户的一些信息记录）。

播放同步：https://github.com/sd5913/The-Loudest-WER-/pull/8

视频导出：https://github.com/sd5913/The-Loudest-WER-/pull/11

·  Yuanyuan 真人试玩与问题修复

组织新用户试玩，记录卡点和问题；修复后复测。

评审要求：https://github.com/sd5913/The-Loudest-WER-/issues/5

·  Tao Xinyan 宠物声音与素材管理

补齐仓鼠、海獭音源并修复相关动作；整理全部素材来源、授权及宠物动画，操作流程以及可使用链接放入md显眼位置。

最后一起检查：录音 → 裁剪 → 编曲 → 保存重开 → 唱片播放 → 音乐／视频导出。






### 角色素材整理与 AI 声音采样可行性验证 

#### 1. 角色素材来源与素材包整理

本项目以像素风格宠物作为核心交互角色，角色视觉与声音素材共同构成宠物的个性化表现。现阶段优先整理项目已有的宠物角色资源，并统一管理后续新增的动态素材与声音文件。

- **角色视觉素材：** 沿用项目现有宠物素材包中的角色资源，包括不同宠物的像素形象及对应透明背景图片，保持整体视觉风格一致。
- **动态表现素材：** 计划为多只宠物准备对应的动态视频或动画素材，用于表现宠物在不同交互情境下的状态变化，例如待机、演奏等。
- **声音素材：** 整理项目已有的宠物声音样本，以及用户录制或上传的个性化声音，作为宠物声音表现和后续 AI 采样实验的基础素材。
- **素材管理：** 统一登记角色名称、素材文件、来源及格式，按视觉素材、动态素材和声音素材分类保存，便于后续替换、调用和维护。

#### 2. 宠物声音特征保留与 AI 采样

项目使用 ElevenLabs 作为 AI 声音服务，探索宠物原始声音与 AI 生成声音之间的结合，使不同宠物在音乐创作过程中保留具有辨识度的声音特点。

目前主要考虑两个方向：

- **原始声音处理：** 使用宠物已有的录音或上传音频，通过 Volume、Pitch、Rhythm 等参数调整声音表现，使其适应音乐编排，同时尽量保留原始音色。
- **AI 声音生成：** 结合 ElevenLabs 的声音生成能力，利用参考音频或声音描述探索不同宠物的个性化声音表现，使生成的声音与对应角色形成关联。

AI 生成声音的效果取决于参考音频质量、模型能力及具体生成方式。项目需要在实际使用中比较原始音频与生成结果，判断声音特征的保留程度，以及生成声音是否适合循环播放和音乐编排。

#### 3. 实际尝试与测试结果

- **宠物声音素材：** 结合项目已有的内置声音样本，以及宠物录音、上传功能，为不同宠物提供独立的声音输入来源。
- **ElevenLabs 接入与使用：** 项目已使用 ElevenLabs 进行 AI 声音相关功能开发，将 AI 声音生成纳入宠物声音系统，作为个性化声音表现的技术支持。
- **声音与音乐参数结合：** 通过 Studio 中的 Volume、Pitch、Rhythm、Repeat 等控制项，对宠物声音进行调整，使其能够参与音乐创作。
- **声音特征保留：** 需要进一步通过不同宠物的参考音频与生成结果进行对比，观察音色辨识度、声音稳定性及音乐适配程度。

**阶段性结果：** 项目已具备 AI 声音服务的实际使用基础，并结合现有宠物声音输入与音乐参数控制形成了声音个性化的实现路径。对于不同宠物原始音色能否被稳定保留，仍需通过样本对比进一步评估。

#### 4. 可行性结论与功能建议

| 功能方向 | 可行性判断 | 建议 |
|---|---|---|
| 多只宠物独立声音素材 | 现有录音、上传及内置音源可支持 | 保留 |
| 宠物原始声音参数调整 | 可结合现有音乐控制项实现 | 保留 |
| ElevenLabs AI 声音生成 | 项目已实际使用，具备接入基础 | 保留 |
| AI 生成声音与原始音色匹配 | 仍需进一步对比验证 | 继续优化 |
| 动态角色与演奏状态联动 | 需要结合最终素材和播放逻辑测试 | 后续完善 |

总结：ElevenLabs 为项目提供了 AI 声音生成的技术基础。建议保留 AI 声音功能，同时保留宠物原始声音作为个性化参考，使宠物声音既能参与音乐编排，也能尽可能维持角色自身的辨识度。

### Pet actions and Collection playback / 宠物动作与唱片播放

See [28 November implementation and test notes](docs/PET_PERFORMANCE_2026-11-28.md) for original pet calls, saved expressions, the vinyl player and verified export checks.

Use **English**, **繁體**, or **简体** beside the WER! logo to switch the interface language. Your browser remembers the choice across pages.

Manual Compose includes My Pets thumbnails above the mixer. Click to add an owned pet to the stage, or select it if already present. New pets saved in another tab appear automatically. The stage supports six performers.

## User Playtest

We conducted playtests with real users to identify usability issues and improve the game experience.

- User A: 8 issues identified.
- User B: 15 issues identified.

[View Full User Playtest Report](USER_TESTING.md)

---

# Pet Assets & Usage Guide｜宠物素材来源、授权与使用指南

本章节统一整理项目中的宠物角色、动画、声音及乐器素材来源、授权情况和基本操作流程，方便团队成员查找、替换和维护素材。

## 1. Pet Asset Sources｜宠物素材来源

### 1.1 宠物角色视觉素材

项目包含像素风格宠物角色及其透明背景图片，均为使用 AI 工具生成并用于本项目的视觉素材。

- **素材来源：** AI 生成，专门用于本项目。
- **生成者：** Tao Xinyan。
- **原始素材链接：** 无单独的外部素材链接（由项目成员使用 AI 工具生成）。
- **素材目录：** `assets/pets/`
- **格式：** PNG / 透明背景。
- **授权说明：** 素材的使用和再分发应遵守所使用 AI 平台的服务条款；如生成过程中使用第三方参考图片或素材，应另行确认并记录其来源及授权情况。

### 1.2 宠物动态动画素材

当前已整理五种宠物角色，每种角色包含三种动作状态，共 15 组动画：

- Gray Cat（灰猫）
- Dachshund（腊肠犬）
- Samoyed（萨摩耶）
- Hamster（仓鼠）
- Sea Otter（海獭）

动作状态：
- **Gentle：** 温和、平静状态
- **Normal：** 普通、日常状态
- **Excited：** 兴奋、演奏状态

素材记录：
- **素材来源：** 由项目成员 Tao Xinyan 使用 AI 工具生成，专门用于本项目。
- **生成内容：** 五种宠物角色的 Gentle、Normal、Excited 三种状态，共 15 组动态视频。
- **原始格式：** ProRes MOV。
- **网页使用格式：** Lossless RGBA WebP 帧图。
- **转换参数：** 12 fps、256 × 256、8 列帧图，保留透明通道。
- **素材目录：** `assets/pets/moods/`
- **授权说明：** 属于本项目使用的 AI 生成素材；使用、修改及再分发应遵守所使用 AI 平台的服务条款。若生成过程中使用第三方参考图或素材，应另行记录其来源及许可。

详细动画文件及转换信息见 [宠物动画来源记录](assets/pets/moods/CREDITS.txt)。

### 1.3 宠物声音素材

项目声音素材分为内置合成音效、外部动物录音、成员提供的录音和用户自定义声音。

**内置合成音效**
- 部分 WAV 为项目制作的合成示例音效，并非真实动物录音。
- 用于宠物声音预览及音乐创作。
- 目录：`assets/sounds/`

**外部动物录音**
- Starter Cat：Wikimedia Commons，George Miquilena，CC0 1.0。
  - 来源：https://commons.wikimedia.org/wiki/File:Maullido_de_gata_hembra_joven.ogg
- Starter Dachshund：Wikimedia Commons，Broadbeer，Public Domain。
  - 来源：https://commons.wikimedia.org/wiki/File:George_vuf_1996.ogg
- Starter Samoyed：Wikimedia Commons，Amada44，CC BY-SA 3.0。
  - 来源：https://commons.wikimedia.org/wiki/File:Barking_of_a_dog_2.ogg
  - 再使用时需署名、附上许可链接，并说明进行了 MP3 格式转换。

**成员提供或来源待确认的录音**
- Sea Otter：项目成员提供的录音；外部原始来源和许可待确认。
- Hamster：沿用项目已有录音；原始来源和许可待确认。

**用户自定义声音**
- 支持用户录音或上传音频，并进行试听、裁剪和保存。
- 用户上传的声音不代表项目拥有其版权，未经授权不应作为公共素材重新分发。

完整声音素材记录见 [assets/sounds/README.txt](assets/sounds/README.txt)。

### 1.4 乐器声音素材

- **来源：** FluidR3 GM SoundFont，由 gleitz/midi-js-soundfonts 分发。
- **来源网站：** https://gleitz.github.io/midi-js-soundfonts/
- **授权协议：** Creative Commons Attribution 3.0 Unported（CC BY 3.0）。
- **许可链接：** https://creativecommons.org/licenses/by/3.0/
- **素材及处理说明：** 详见 [assets/instruments/CREDITS.txt](assets/instruments/CREDITS.txt)。

## 2. Asset Licensing｜素材授权与使用说明

项目素材按来源区分为原创、项目成员提供、外部授权和用户上传四类：

- **原创素材：** 记录创作者及项目使用范围。
- **成员提供素材：** 记录提供者、日期，并确认是否允许公开展示、修改及再分发。
- **外部素材：** 记录原始网页、作者、许可协议及必要署名；遵守对应许可中的条件。
- **用户上传素材：** 仅作为用户个人创作输入，未经授权不应作为项目公共素材传播。

尚未确认来源或授权的素材统一标记为「待核实」，不得默认具有商业使用或自由再分发权限。

### 授权信息登记模板

| 素材名称 | 作者 / 提供者 | 原始来源链接 | 授权协议 | 使用范围 / 状态 |
|---|---|---|---|---|
| 宠物角色 PNG | [待补充] | [待补充] | [待确认] | [待确认] |
| 15 组宠物 MOV 动画 | Tao Xinyan（AI 生成） | AI 工具生成 | 遵守所用平台服务条款 | 项目专用 AI 生成素材；第三方参考素材另行核查 |
| Hamster 声音 | [待补充] | [待补充] | [待确认] | [待确认] |
| Sea Otter 声音 | 项目成员提供 | [待补充] | [待确认] | [待确认] |

## 3. Pet Animation System｜宠物动画系统

每只宠物对应 Gentle、Normal、Excited 三种动作状态。动画状态可根据音乐参数自动变化，也可以由用户手动选择。

**当前自动切换规则：**
- Pitch ≤ -3 st：Gentle。
- Pitch ≥ +3 st：Excited。
- -3 st < Pitch < +3 st：Normal。
- Tone Strength ≥ 85%：也会触发 Excited 状态。

以上属于基于音乐参数的视觉反馈，并非自动情绪识别。动作选择会随音乐轨道保存，并在重新打开已保存作品时恢复。

### 动画文件目录

路径：`assets/pets/moods/`

| 宠物 | Gentle | Normal | Excited |
|---|---|---|---|
| Gray Cat | `gray-cat-gentle.webp` | `gray-cat-normal.webp` | `gray-cat-exciting.webp` |
| Dachshund | `dachshund-gentle.webp` | `dachshund-normal.webp` | `dachshund-exciting.webp` |
| Samoyed | `samoyed-gentle.webp` | `samoyed-normal.webp` | `samoyed-exciting.webp` |
| Hamster | `hamster-gentle.webp` | `hamster-normal.webp` | `hamster-exciting.webp` |
| Sea Otter | `sea-otter-gentle.webp` | `sea-otter-normal.webp` | `sea-otter-exciting.webp` |

动画帧数及播放参数以 [manifest.json](assets/pets/moods/manifest.json) 为准。原始 MOV 转换后生成 WebP 帧图，网页动画不使用原始视频中的声音，音乐仍由 Studio 原有音频引擎播放。

## 4. How to Use｜素材操作流程

### 4.1 查看或替换宠物图片

1. 在 GitHub 打开项目仓库，进入 `assets/pets/` 目录。
2. 找到需要替换的宠物图片。
3. 上传新图片，尽量保留原文件名、透明背景、画布比例和主体位置。
4. 本地或网页刷新后检查显示效果。
5. 确认无误后，将修改提交到当前使用的开发分支；完成检查后，再通过 Pull Request 合并到项目主分支。

### 4.2 添加或替换宠物动画

1. 准备透明背景 MOV 动画，并确认拥有项目使用所需的授权。
2. 按「宠物名称-状态」命名，例如 `graycat-gentle.mov`、`graycat-normal.mov`、`graycat-exciting.mov`。
3. 使用项目脚本 `scripts/build-pet-moods.py` 转换。脚本需要 FFmpeg，并要求支持 libwebp。
4. 转换后检查 `assets/pets/moods/` 中生成的 WebP 帧图及 `manifest.json`。
5. 检查宠物三种状态、透明背景、播放速度和切换效果。
6. 测试 Pitch 自动切换、手动选择以及保存/重新打开后的状态恢复。
7. 更新动画来源及授权记录。

转换命令示例：

```bash
python3 scripts/build-pet-moods.py /path/to/originals --ffmpeg ffmpeg
```

其中 `/path/to/originals` 替换为原始 MOV 文件所在文件夹路径。原始 MOV 文件不会被脚本修改。

### 4.3 添加或替换宠物声音

1. 准备 WAV、MP3 或其他项目支持的音频文件，并确认来源及授权。
2. 将内置声音素材放入 `assets/sounds/`。
3. 检查代码中对应宠物的声音文件路径及文件名。
4. 在 Studio 选择对应宠物试听，检查音量、音高、节奏和循环效果。
5. 测试保存、重新打开及 WAV/视频导出是否正常。
6. 在 `assets/sounds/README.txt` 中登记来源、作者、许可和处理方式。

### 4.4 使用 ElevenLabs

1. 打开项目中的 AI 声音生成入口。
2. 根据页面功能输入声音描述或提供允许使用的参考音频。
3. 按页面提示提交生成请求并试听结果。
4. 比较生成声音与宠物原始声音，检查角色辨识度及音乐适配效果。
5. 确认使用范围和服务条款后，再将生成结果用于项目。

注意：ElevenLabs API Key 应保存在服务端环境变量中，不应写入前端代码或提交到公开仓库。AI 生成结果的使用权和限制应以服务条款及具体账户/计划条件为准。

## 5. Useful Links｜常用链接

- [项目 GitHub 仓库](https://github.com/sd5913/The-Loudest-WER-)
- [宠物动画素材目录](https://github.com/sd5913/The-Loudest-WER-/tree/Tao-Xinyan/assets/pets/moods)
- [宠物动画来源记录](https://github.com/sd5913/The-Loudest-WER-/blob/Tao-Xinyan/assets/pets/moods/CREDITS.txt)
- [动画帧数与参数清单](https://github.com/sd5913/The-Loudest-WER-/blob/Tao-Xinyan/assets/pets/moods/manifest.json)
- [宠物声音来源记录](https://github.com/sd5913/The-Loudest-WER-/blob/Tao-Xinyan/assets/sounds/README.txt)
- [乐器音源授权记录](https://github.com/sd5913/The-Loudest-WER-/blob/Tao-Xinyan/assets/instruments/CREDITS.txt)
- [动画转换脚本](https://github.com/sd5913/The-Loudest-WER-/blob/Tao-Xinyan/scripts/build-pet-moods.py)
- [宠物动作实现与测试记录](https://github.com/sd5913/The-Loudest-WER-/blob/Tao-Xinyan/docs/PET_PERFORMANCE_2026-11-28.md)
- [ElevenLabs 官方网站](https://elevenlabs.io/)
- [ElevenLabs API 文档](https://elevenlabs.io/docs)

## 6. Maintenance Notes｜维护说明

新增或替换宠物、动画、声音素材时，应同步更新素材目录、来源记录和授权信息。替换前保留原始文件备份，并在个人开发分支完成预览和测试后再提交。所有尚未确认的来源与授权均应保留「待核实」标记，避免误将素材描述为可自由商用或再分发。

