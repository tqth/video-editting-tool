# video-editting-tool

207 template dựng video **hoàn toàn bằng code** (HTML, Canvas, Three.js → MP4), gộp từ hai repo mã nguồn mở. Các template hoạt hình đã được bỏ.

| Engine | Template | Hợp với | Khổ hình | Dùng thế nào |
|---|:-:|---|---|---|
| [`explainer-video/`](explainer-video/) | 115 | Explainer kiểu YouTube, bản đồ, 3D, dữ liệu, ra mắt sản phẩm, Shorts | 16:9 và 9:16 | Mỗi template render được ngay bằng một lệnh |
| [`lemo-opuscar/`](lemo-opuscar/) | 92 | Phim ngắn đậm chất mỹ thuật: tranh, in ấn, phim cũ, bản vẽ, 3D thu nhỏ | 16:9 mặc định, đổi được bằng `--size` | Agent đọc `STYLE.md` rồi dựng phim mới theo chủ đề của bạn |

## Cài đặt

Cần có sẵn: **Node 20+**, **ffmpeg 7+**, **Python 3.11 – 3.13**, và **Git for Windows** nếu dùng Windows.

Chạy ở thư mục gốc của repo:

```powershell
npm run setup
```

```powershell
python -m pip install numpy scipy edge-tts pillow
```

Lệnh đầu cài gói Node cho cả hai engine, trình duyệt headless và `.venv` của lemo-opuscar. Lệnh sau cài thư viện âm thanh và giọng đọc cho explainer-video.

Phần thêm cho lemo-opuscar, chỉ cài khi phim cần:

| Lệnh | Thêm gì |
|---|---|
| `npm run setup voice` | Giọng đọc Kokoro (offline), edge-tts, kiểm tra lời bằng Whisper (khoảng 0,55 GB) |
| `npm run setup music` | Nhạc cụ gảy dây (khoảng 140 MB) |

Thư viện nhạc cụ mẫu (70–400 MB mỗi bộ) tự tải về khi bản nhạc cần tới.

## Dùng với Claude Code

Mở Claude Code ngay tại thư mục này rồi nói điều bạn muốn. [`AGENTS.md`](AGENTS.md) chỉ cho agent chọn đúng engine:

```text
Làm video 30 giây 9:16 về giá cà phê, dùng template vox-halftone
```

```text
Làm phim ngắn theo phong cách ukiyoe kể về cảng Hội An
```

## Dùng bằng dòng lệnh

### explainer-video

Xem gallery, rồi mở <http://127.0.0.1:4173/docs/index.html>:

```powershell
npm run gallery
```

Render một template thành MP4 có nhạc và hiệu ứng:

```powershell
node explainer-video/core/build-film.mjs vox-halftone --aspect 16:9 --fps 30 --out out/vox.mp4
```

Bản dọc cho Shorts, Reels, TikTok:

```powershell
node explainer-video/core/build-film.mjs vox-halftone --aspect 9:16 --fps 30 --out out/vox-doc.mp4
```

Kiểm tra chữ có tràn hoặc đè nhau không:

```powershell
node explainer-video/core/render/readcheck.mjs vox-halftone --aspect both
```

Để làm video của riêng bạn, chép `explainer-video/styles/<template>/demo/index.html` sang thư mục khác, sửa nội dung, rồi đưa đường dẫn file đó vào thay cho tên template.

### lemo-opuscar

Phim của bạn nằm trong `lemo-opuscar/films/<tên>/` (git bỏ qua thư mục này). Mỗi phim có một `index.html` khai báo `window.DUR`, `window.render(t)` và `window.READY`.

Chụp thử vài khung hình ở giây 1.5 và 3:

```powershell
node lemo-opuscar/core/render/still.mjs lemo-opuscar/films/ten-phim 1.5 3
```

Render hình:

```powershell
node lemo-opuscar/core/render/video.mjs lemo-opuscar/films/ten-phim --fps 24
```

Ghép tiếng và cân âm lượng, chạy trong **Git Bash** tại `lemo-opuscar/`:

```bash
sh core/render/mux.sh films/ten-phim/out/video.mp4 films/ten-phim/mix.wav films/ten-phim/film.mp4
```

> **Lưu ý:** thư mục `demo/` của lemo-opuscar chủ yếu để đọc và học kỹ thuật. Tác giả không đưa font, ảnh và âm thanh của demo vào git, nên đa số demo không render được ngay. Điều này có từ repo gốc. Khi cần, `demo/build.sh` của từng template tải lại chúng.

Tài liệu chi tiết: [`DIRECTOR.md`](lemo-opuscar/DIRECTOR.md) (đạo diễn), [`TECHNIQUE.md`](lemo-opuscar/TECHNIQUE.md) (kỹ thuật), [`core/README.md`](lemo-opuscar/core/README.md) (mọi lệnh).

## Danh sách template

Bảng có mô tả và tên phim mẫu: [explainer-video](explainer-video/styles/INDEX.md) · [lemo-opuscar](lemo-opuscar/styles/README.md).

### explainer-video (115)

| Nhóm | Số lượng | Template |
|---|:-:|---|
| **Product & App Showcases** | 10 | [`macbook-3d-showcase`](explainer-video/styles/macbook-3d-showcase/STYLE.md) · [`saas-spatial-tour`](explainer-video/styles/saas-spatial-tour/STYLE.md) · [`iphone-spatial-reel`](explainer-video/styles/iphone-spatial-reel/STYLE.md) · [`spatial-command-k`](explainer-video/styles/spatial-command-k/STYLE.md) · [`github-3d-skyline`](explainer-video/styles/github-3d-skyline/STYLE.md) · [`bento-keynote`](explainer-video/styles/bento-keynote/STYLE.md) · [`product-hunt-teaser`](explainer-video/styles/product-hunt-teaser/STYLE.md) · [`before-after-ux-slider`](explainer-video/styles/before-after-ux-slider/STYLE.md) · [`pricing-tier-magnet`](explainer-video/styles/pricing-tier-magnet/STYLE.md) · [`founder-mrr-milestone`](explainer-video/styles/founder-mrr-milestone/STYLE.md) |
| **Viral Shorts & Countdowns** | 8 | [`kinetic-stomp-drums`](explainer-video/styles/kinetic-stomp-drums/STYLE.md) · [`social-thread-viral`](explainer-video/styles/social-thread-viral/STYLE.md) · [`year-wrapped-recap`](explainer-video/styles/year-wrapped-recap/STYLE.md) · [`quiz-countdown-hook`](explainer-video/styles/quiz-countdown-hook/STYLE.md) · [`receipt-expose-scroll`](explainer-video/styles/receipt-expose-scroll/STYLE.md) · [`day30-challenge-tracker`](explainer-video/styles/day30-challenge-tracker/STYLE.md) · [`quote-highlighter-reel`](explainer-video/styles/quote-highlighter-reel/STYLE.md) · [`viral-retention-hook`](explainer-video/styles/viral-retention-hook/STYLE.md) |
| **AI Workflows & Tech Reviews** | 17 | [`agent-swarm-orch`](explainer-video/styles/agent-swarm-orch/STYLE.md) · [`cinema-code-diff`](explainer-video/styles/cinema-code-diff/STYLE.md) · [`cli-terminal-launch`](explainer-video/styles/cli-terminal-launch/STYLE.md) · [`llm-transformer-3d`](explainer-video/styles/llm-transformer-3d/STYLE.md) · [`system-arch-iso`](explainer-video/styles/system-arch-iso/STYLE.md) · [`algorithm-manim-canvas`](explainer-video/styles/algorithm-manim-canvas/STYLE.md) · [`intuitive-3d-physics`](explainer-video/styles/intuitive-3d-physics/STYLE.md) · [`kinetic-data-poster`](explainer-video/styles/kinetic-data-poster/STYLE.md) · [`stat-chart-race`](explainer-video/styles/stat-chart-race/STYLE.md) · [`ai-automation-pipeline`](explainer-video/styles/ai-automation-pipeline/STYLE.md) · [`old-vs-new-workflow`](explainer-video/styles/old-vs-new-workflow/STYLE.md) · [`prompt-to-profit-loop`](explainer-video/styles/prompt-to-profit-loop/STYLE.md) · [`side-hustle-scoreboard`](explainer-video/styles/side-hustle-scoreboard/STYLE.md) · [`api-cost-showdown`](explainer-video/styles/api-cost-showdown/STYLE.md) · [`local-vs-cloud-stack`](explainer-video/styles/local-vs-cloud-stack/STYLE.md) · [`tool-stack-blueprint`](explainer-video/styles/tool-stack-blueprint/STYLE.md) · [`branch-hardware-3d`](explainer-video/styles/branch-hardware-3d/STYLE.md) |
| **Investigations, Scams & True Crime** | 12 | [`coldfusion-empire`](explainer-video/styles/coldfusion-empire/STYLE.md) · [`vox-halftone`](explainer-video/styles/vox-halftone/STYLE.md) · [`magnates-corkboard`](explainer-video/styles/magnates-corkboard/STYLE.md) · [`split-timeline-heist`](explainer-video/styles/split-timeline-heist/STYLE.md) · [`sunnyv2-rise-fall`](explainer-video/styles/sunnyv2-rise-fall/STYLE.md) · [`aviation-blackbox-radar`](explainer-video/styles/aviation-blackbox-radar/STYLE.md) · [`fern-3d-crime-room`](explainer-video/styles/fern-3d-crime-room/STYLE.md) · [`ponzi-pyramid-collapse`](explainer-video/styles/ponzi-pyramid-collapse/STYLE.md) · [`aviation-design-chronicle`](explainer-video/styles/aviation-design-chronicle/STYLE.md) · [`lemmino-noir-dossier`](explainer-video/styles/lemmino-noir-dossier/STYLE.md) · [`epichistory-3d-campaign`](explainer-video/styles/epichistory-3d-campaign/STYLE.md) · [`macmave-3d-mystery`](explainer-video/styles/macmave-3d-mystery/STYLE.md) |
| **Business, Money & Global Maps** | 28 | [`3d-globe-network`](explainer-video/styles/3d-globe-network/STYLE.md) · [`geopolitics-chokepoint`](explainer-video/styles/geopolitics-chokepoint/STYLE.md) · [`wealth-compounding`](explainer-video/styles/wealth-compounding/STYLE.md) · [`macro-cycle-clock`](explainer-video/styles/macro-cycle-clock/STYLE.md) · [`rich-vs-broke-cashflow`](explainer-video/styles/rich-vs-broke-cashflow/STYLE.md) · [`inflation-basket-shrink`](explainer-video/styles/inflation-basket-shrink/STYLE.md) · [`spotlight-map-flyover`](explainer-video/styles/spotlight-map-flyover/STYLE.md) · [`empire-territory-timelapse`](explainer-video/styles/empire-territory-timelapse/STYLE.md) · [`battle-map-tactics`](explainer-video/styles/battle-map-tactics/STYLE.md) · [`billion-dark-cinema`](explainer-video/styles/billion-dark-cinema/STYLE.md) · [`metro-line-growth`](explainer-video/styles/metro-line-growth/STYLE.md) · [`ops-room-track`](explainer-video/styles/ops-room-track/STYLE.md) · [`military-toe-cards`](explainer-video/styles/military-toe-cards/STYLE.md) · [`siege-fortress-diagram`](explainer-video/styles/siege-fortress-diagram/STYLE.md) · [`naval-convoy-chart`](explainer-video/styles/naval-convoy-chart/STYLE.md) · [`polity-year-morph`](explainer-video/styles/polity-year-morph/STYLE.md) · [`empire-rank-timeline`](explainer-video/styles/empire-rank-timeline/STYLE.md) · [`border-microcartography`](explainer-video/styles/border-microcartography/STYLE.md) · [`geo-puzzle-diagram`](explainer-video/styles/geo-puzzle-diagram/STYLE.md) · [`ancient-civ-mapboard`](explainer-video/styles/ancient-civ-mapboard/STYLE.md) · [`token-senate-diagram`](explainer-video/styles/token-senate-diagram/STYLE.md) · [`flotilla-track-diagram`](explainer-video/styles/flotilla-track-diagram/STYLE.md) · [`finance-diorama-3d`](explainer-video/styles/finance-diorama-3d/STYLE.md) · [`polymatter-vector-econ`](explainer-video/styles/polymatter-vector-econ/STYLE.md) · [`realdata-3d-columns`](explainer-video/styles/realdata-3d-columns/STYLE.md) · [`bazbattles-war-parchment`](explainer-video/styles/bazbattles-war-parchment/STYLE.md) · [`eastory-frontline-map`](explainer-video/styles/eastory-frontline-map/STYLE.md) · [`geohistory-map-chronicle`](explainer-video/styles/geohistory-map-chronicle/STYLE.md) |
| **How Things Work & 3D Cutaways** | 31 | [`blackhole-glsl`](explainer-video/styles/blackhole-glsl/STYLE.md) · [`exploded-3d`](explainer-video/styles/exploded-3d/STYLE.md) · [`bio-cellular-micro`](explainer-video/styles/bio-cellular-micro/STYLE.md) · [`wealth-scale-skyscraper`](explainer-video/styles/wealth-scale-skyscraper/STYLE.md) · [`dopamine-brain-spike`](explainer-video/styles/dopamine-brain-spike/STYLE.md) · [`motorsport-crash-replay`](explainer-video/styles/motorsport-crash-replay/STYLE.md) · [`heritage-architecture-walk`](explainer-video/styles/heritage-architecture-walk/STYLE.md) · [`amerra-medical-3d`](explainer-video/styles/amerra-medical-3d/STYLE.md) · [`ancient-athens-3d`](explainer-video/styles/ancient-athens-3d/STYLE.md) · [`astrum-space-odyssey`](explainer-video/styles/astrum-space-odyssey/STYLE.md) · [`cellular-bio-3d`](explainer-video/styles/cellular-bio-3d/STYLE.md) · [`crash-physics-3d`](explainer-video/styles/crash-physics-3d/STYLE.md) · [`evolution-agent-blobs`](explainer-video/styles/evolution-agent-blobs/STYLE.md) · [`hoog-3d-monolith`](explainer-video/styles/hoog-3d-monolith/STYLE.md) · [`lesics-engineering-3d`](explainer-video/styles/lesics-engineering-3d/STYLE.md) · [`science-scale-journeys`](explainer-video/styles/science-scale-journeys/STYLE.md) · [`pharma-moa-whiteboard`](explainer-video/styles/pharma-moa-whiteboard/STYLE.md) · [`machine-cutaway-3d`](explainer-video/styles/machine-cutaway-3d/STYLE.md) · [`engineering-force-diagram`](explainer-video/styles/engineering-force-diagram/STYLE.md) · [`civic-infra-exploded`](explainer-video/styles/civic-infra-exploded/STYLE.md) · [`structural-load-sketch`](explainer-video/styles/structural-load-sketch/STYLE.md) · [`industrial-flow-cutaway`](explainer-video/styles/industrial-flow-cutaway/STYLE.md) · [`nautical-diagram-cutaway`](explainer-video/styles/nautical-diagram-cutaway/STYLE.md) · [`anatomy-orbit-tutorial`](explainer-video/styles/anatomy-orbit-tutorial/STYLE.md) · [`organ-physiology-anim`](explainer-video/styles/organ-physiology-anim/STYLE.md) · [`clinical-procedure-3d`](explainer-video/styles/clinical-procedure-3d/STYLE.md) · [`cosmos-ambient-odyssey`](explainer-video/styles/cosmos-ambient-odyssey/STYLE.md) · [`speculative-ship-systems`](explainer-video/styles/speculative-ship-systems/STYLE.md) · [`canon-ship-turntable`](explainer-video/styles/canon-ship-turntable/STYLE.md) · [`globaldata-3d-scale`](explainer-video/styles/globaldata-3d-scale/STYLE.md) · [`nasa-cosmos-sim`](explainer-video/styles/nasa-cosmos-sim/STYLE.md) |
| **Mindset, Psychology & Books** | 4 | [`domino-chain-3d`](explainer-video/styles/domino-chain-3d/STYLE.md) · [`pareto-80-20-lever`](explainer-video/styles/pareto-80-20-lever/STYLE.md) · [`domain-knowledge-poster`](explainer-video/styles/domain-knowledge-poster/STYLE.md) · [`schooloflife-vintage-collage`](explainer-video/styles/schooloflife-vintage-collage/STYLE.md) |
| **Cinematic Essays & Visual Craft** | 5 | [`quantum-fluid-shader`](explainer-video/styles/quantum-fluid-shader/STYLE.md) · [`swiss-kinetic`](explainer-video/styles/swiss-kinetic/STYLE.md) · [`cyberpunk-glitch`](explainer-video/styles/cyberpunk-glitch/STYLE.md) · [`liquid-glass-manifesto`](explainer-video/styles/liquid-glass-manifesto/STYLE.md) · [`sports-telestrator`](explainer-video/styles/sports-telestrator/STYLE.md) |

### lemo-opuscar (92)

| Nhóm | Số lượng | Template |
|---|:-:|---|
| **Edit & Documentary** | 8 | [`caption-news`](lemo-opuscar/styles/caption-news/STYLE.md) · [`newsreel`](lemo-opuscar/styles/newsreel/STYLE.md) · [`countdown`](lemo-opuscar/styles/countdown/STYLE.md) · [`city-symphony`](lemo-opuscar/styles/city-symphony/STYLE.md) · [`visual-investigation`](lemo-opuscar/styles/visual-investigation/STYLE.md) · [`kino-montage`](lemo-opuscar/styles/kino-montage/STYLE.md) · [`telestrator`](lemo-opuscar/styles/telestrator/STYLE.md) · [`news-package`](lemo-opuscar/styles/news-package/STYLE.md) |
| **Painting & Illustration** | 5 | [`crayon-book`](lemo-opuscar/styles/crayon-book/STYLE.md) · [`watercolor`](lemo-opuscar/styles/watercolor/STYLE.md) · [`impasto`](lemo-opuscar/styles/impasto/STYLE.md) · [`urban-sketch`](lemo-opuscar/styles/urban-sketch/STYLE.md) · [`colored-pencil`](lemo-opuscar/styles/colored-pencil/STYLE.md) |
| **Sketch & Board** | 6 | [`one-line`](lemo-opuscar/styles/one-line/STYLE.md) · [`whiteboard`](lemo-opuscar/styles/whiteboard/STYLE.md) · [`chalkboard`](lemo-opuscar/styles/chalkboard/STYLE.md) · [`sketchnote`](lemo-opuscar/styles/sketchnote/STYLE.md) · [`ipad-sketch`](lemo-opuscar/styles/ipad-sketch/STYLE.md) · [`marker-paper`](lemo-opuscar/styles/marker-paper/STYLE.md) |
| **Traditional Crafts** | 7 | [`ink-wash`](lemo-opuscar/styles/ink-wash/STYLE.md) · [`shadow-puppet`](lemo-opuscar/styles/shadow-puppet/STYLE.md) · [`ukiyoe`](lemo-opuscar/styles/ukiyoe/STYLE.md) · [`papercut-red`](lemo-opuscar/styles/papercut-red/STYLE.md) · [`paper-lantern`](lemo-opuscar/styles/paper-lantern/STYLE.md) · [`stained-glass`](lemo-opuscar/styles/stained-glass/STYLE.md) · [`gilded-illumination`](lemo-opuscar/styles/gilded-illumination/STYLE.md) |
| **Print & Printmaking** | 8 | [`risograph`](lemo-opuscar/styles/risograph/STYLE.md) · [`halftone-dossier`](lemo-opuscar/styles/halftone-dossier/STYLE.md) · [`woodcut`](lemo-opuscar/styles/woodcut/STYLE.md) · [`engraving`](lemo-opuscar/styles/engraving/STYLE.md) · [`silkscreen-poster`](lemo-opuscar/styles/silkscreen-poster/STYLE.md) · [`printed-long-take`](lemo-opuscar/styles/printed-long-take/STYLE.md) · [`pop-art`](lemo-opuscar/styles/pop-art/STYLE.md) · [`vintage-collage`](lemo-opuscar/styles/vintage-collage/STYLE.md) |
| **Graphic & Type** | 8 | [`swiss-motion`](lemo-opuscar/styles/swiss-motion/STYLE.md) · [`spy-titles`](lemo-opuscar/styles/spy-titles/STYLE.md) · [`art-deco`](lemo-opuscar/styles/art-deco/STYLE.md) · [`pictogram-motion`](lemo-opuscar/styles/pictogram-motion/STYLE.md) · [`bauhaus-shapes`](lemo-opuscar/styles/bauhaus-shapes/STYLE.md) · [`flat-space-explainer`](lemo-opuscar/styles/flat-space-explainer/STYLE.md) · [`text-flash-cuts`](lemo-opuscar/styles/text-flash-cuts/STYLE.md) · [`silhouette-rhythm`](lemo-opuscar/styles/silhouette-rhythm/STYLE.md) |
| **Line Diagrams** | 8 | [`blueprint`](lemo-opuscar/styles/blueprint/STYLE.md) · [`iso-infographic`](lemo-opuscar/styles/iso-infographic/STYLE.md) · [`teardown`](lemo-opuscar/styles/teardown/STYLE.md) · [`hardcore-info`](lemo-opuscar/styles/hardcore-info/STYLE.md) · [`precise-mechanism`](lemo-opuscar/styles/precise-mechanism/STYLE.md) · [`instruction-manual`](lemo-opuscar/styles/instruction-manual/STYLE.md) · [`pen-plotter`](lemo-opuscar/styles/pen-plotter/STYLE.md) · [`assembly-line-diagram`](lemo-opuscar/styles/assembly-line-diagram/STYLE.md) |
| **Games** | 4 | [`pixel-rpg`](lemo-opuscar/styles/pixel-rpg/STYLE.md) · [`hd-2d`](lemo-opuscar/styles/hd-2d/STYLE.md) · [`microgame`](lemo-opuscar/styles/microgame/STYLE.md) · [`game-show`](lemo-opuscar/styles/game-show/STYLE.md) |
| **Film & Tape** | 5 | [`ascii-crt`](lemo-opuscar/styles/ascii-crt/STYLE.md) · [`silent-film`](lemo-opuscar/styles/silent-film/STYLE.md) · [`backrooms`](lemo-opuscar/styles/backrooms/STYLE.md) · [`scratch-film`](lemo-opuscar/styles/scratch-film/STYLE.md) · [`double-exposure`](lemo-opuscar/styles/double-exposure/STYLE.md) |
| **Screens & Interfaces** | 6 | [`dark-keynote`](lemo-opuscar/styles/dark-keynote/STYLE.md) · [`living-screencast`](lemo-opuscar/styles/living-screencast/STYLE.md) · [`hologram-hud`](lemo-opuscar/styles/hologram-hud/STYLE.md) · [`desktop-flythrough`](lemo-opuscar/styles/desktop-flythrough/STYLE.md) · [`spreadsheet`](lemo-opuscar/styles/spreadsheet/STYLE.md) · [`one-bit-dither`](lemo-opuscar/styles/one-bit-dither/STYLE.md) |
| **Light & Lines** | 5 | [`circuit-board`](lemo-opuscar/styles/circuit-board/STYLE.md) · [`firefly-pointillism`](lemo-opuscar/styles/firefly-pointillism/STYLE.md) · [`flow-field`](lemo-opuscar/styles/flow-field/STYLE.md) · [`oscilloscope-math`](lemo-opuscar/styles/oscilloscope-math/STYLE.md) · [`neon-tubes`](lemo-opuscar/styles/neon-tubes/STYLE.md) |
| **3D & Miniature** | 8 | [`brick-toy`](lemo-opuscar/styles/brick-toy/STYLE.md) · [`paper-popup`](lemo-opuscar/styles/paper-popup/STYLE.md) · [`tilt-shift`](lemo-opuscar/styles/tilt-shift/STYLE.md) · [`lowpoly-island`](lemo-opuscar/styles/lowpoly-island/STYLE.md) · [`glass-product`](lemo-opuscar/styles/glass-product/STYLE.md) · [`memphis-diorama`](lemo-opuscar/styles/memphis-diorama/STYLE.md) · [`isometric-picture-book`](lemo-opuscar/styles/isometric-picture-book/STYLE.md) · [`crayon-world`](lemo-opuscar/styles/crayon-world/STYLE.md) |
| **Instruments & Evidence** | 8 | [`satellite-briefing`](lemo-opuscar/styles/satellite-briefing/STYLE.md) · [`briefing-board`](lemo-opuscar/styles/briefing-board/STYLE.md) · [`lidar-survey`](lemo-opuscar/styles/lidar-survey/STYLE.md) · [`microscope`](lemo-opuscar/styles/microscope/STYLE.md) · [`archive-lighttable`](lemo-opuscar/styles/archive-lighttable/STYLE.md) · [`security-xray`](lemo-opuscar/styles/security-xray/STYLE.md) · [`dark-documentary`](lemo-opuscar/styles/dark-documentary/STYLE.md) · [`thermal-camera`](lemo-opuscar/styles/thermal-camera/STYLE.md) |
| **Data & Maps** | 6 | [`dataviz`](lemo-opuscar/styles/dataviz/STYLE.md) · [`white-model`](lemo-opuscar/styles/white-model/STYLE.md) · [`data-physical`](lemo-opuscar/styles/data-physical/STYLE.md) · [`transit-map`](lemo-opuscar/styles/transit-map/STYLE.md) · [`map-explainer`](lemo-opuscar/styles/map-explainer/STYLE.md) · [`pip-simulation`](lemo-opuscar/styles/pip-simulation/STYLE.md) |

## Template đã bỏ (24)

Tiêu chí: phong cách chính là nhân vật hoạt hình, anime, truyện tranh hoặc người que.

- **explainer-video (17):** `ai-risk-creature-fable`, `casually-minimal-doodle`, `cgpgrey-stick-logic`, `clean-vector-explainer`, `dayone-docu-essay`, `desktop-stickman-studio`, `illustrated-civilization-story`, `infographics-flat-motion`, `kento-bento-blueprint`, `kurzgesagt-cosmos`, `mindset-minimal-ink`, `nation-animated-chronicle`, `oversimplified-history-stage`, `rise-fall-map-essay`, `satire-punch-explainer`, `stick-qa-history`, `teded-editorial-cutout`
- **lemo-opuscar (7):** `cel-anime-80s`, `comic-history`, `manga-panels`, `midcentury-toon`, `rubber-hose`, `scifi-toon`, `stick-explainer`

Muốn lấy lại một template, chép thư mục `styles/<tên>` từ repo gốc vào đúng engine, rồi dựng lại chỉ mục:

- explainer-video: `npm --prefix explainer-video run build:catalog`
- lemo-opuscar: `python styleboard/build.py`, chạy trong `lemo-opuscar/`

## Kiểm thử

```powershell
npm test
```

Lệnh này chạy bộ test của explainer-video, gồm kiểm tra cả 115 template ở hai khổ hình, nên mất vài phút. Bộ test cố định số lượng 115 template: nếu thêm hoặc bớt, sửa con số trong `explainer-video/core/tests/run-all-tests.mjs`.

## Nguồn và giấy phép

- `explainer-video/`: [doorlessai/explainer-video](https://github.com/doorlessai/explainer-video), giấy phép [MIT](explainer-video/LICENSE).
- `lemo-opuscar/`: [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar), nhiều giấy phép. Code là MIT; tài liệu `.md`, gồm cả `STYLE.md`, là CC BY-NC 4.0; font, nhạc và dữ liệu bên thứ ba có điều khoản riêng. Phim bạn tự làm là của bạn, kể cả dùng thương mại. Đọc [LICENSE](lemo-opuscar/LICENSE) trước khi phát hành lại hoặc bán chính repo này.

Giữ nguyên các file giấy phép khi chia sẻ repo.
