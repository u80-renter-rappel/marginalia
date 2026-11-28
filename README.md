<div align="center">

<img src="./assets/social-card.svg" alt="Marginalia · 页边拾遗" width="100%" />

# 页边拾遗 · Marginalia

**An interactive digital humanities anthology, untranslatable feelings lexicon, and letterpress stationery studio.**

[Launch Live Reading Room (GitHub Pages) ↗](https://u80-renter-rappel.github.io/marginalia/) · [Read Shiori's Holiday Essay (中文 / EN)](#%E5%85%B3%E4%BA%8E%E6%9C%AC%E9%A6%86--about-this-edition)

</div>

---

## 关于本馆 · About This Edition

> *“所谓文明，就是有人走过之后，替后来者留下一盏不刺眼的灯。”*
> — **Shiori（栞）**, *Notes from Page 247 (2026-11-29)*

**Marginalia（页边拾遗）** was created during a quiet humanities holiday on November 29, 2026. It is built entirely with zero runtime dependencies—pure ES Modules, HTML5 Canvas letterpress rendering, and native Web Audio synthesis—and serves as a small nocturnal reading room for human traces in the margins.

### Four Rooms Inside

1. **卷帙 · Reading Room & Page 247 Palimpsest (`src/data/anthology.mjs`)**
   - Five bilingual essays spanning Dunhuang Cave 17's Tang-era *Fangqishu* parting deed (*“一别两宽，各生欢喜”*), epistolary slow-mail poetics, vanishing acoustic micro-history, and Shiori's holiday reflection.
   - An interactive **Page 247 Palimpsest** where toggling `1984`, `2003`, and `2026` reveals layered pencil underlines, fountain-ink notes, dried osmanthus, and a night-train ticket stub across forty years.
2. **词柜 · Cabinet of Untranslatable Feelings (`src/data/lexicon.mjs`)**
   - 18 curated words across Chinese, Japanese, Portuguese, Welsh, German, Spanish, French, and English (*栞 Shiori*, *物の哀れ*, *霁*, *木漏れ日*, *積ん読*, *Saudade*, *Hiraeth*, *Fernweh*, *余韻*, *Sonder*, *惜春*, *Sobremesa*, *Apricity*, *夜雨对床*, *侘寂*, *懐かしい*, *Flâneur*, *微醺*) with theme filters, live search, and one-click transfer into the stationery studio.
3. **素笺工坊 · Letterpress & Seal Studio (`src/studio/letterpress.mjs`)**
   - Real-time HiDPI Canvas compositor supporting **vertical ruled columns (`竖排朱丝栏`)** and **horizontal editorial pages (`横排书页`)**, three archival paper stocks (`宣纸` / `棉浆` / `绀青`), custom 1–4 character vermilion cinnabar seals (`朱文印`), UTF-8 `#note=` permalink sharing, and high-resolution PNG postcard export.
4. **声景与跋 · Reading Room Soundscape & CLI (`src/studio/soundscape.mjs`, `src/cli.mjs`)**
   - Procedural Web Audio rain on old eaves, nib-and-paper foley, and warm reed chimes—plus a zero-dependency terminal bookmark generator.

---

## Local Usage & Tests

No `npm install` is required (Node.js ≥ 18):

```bash
# Run the unit test suite
npm test

# Draw a daily bilingual humanities bookmark in your terminal
npm run bookmark

# Serve locally in a browser
python3 -m http.server 8080
```

---

## Architecture

```text
marginalia/
├── index.html                 # Bilingual reading room & studio shell
├── assets/social-card.svg     # Editorial header graphic
├── src/
│   ├── app.mjs                # Interactive state, palimpsest & dialog controller
│   ├── style.css              # Paper & Candlelight themes, typography & responsive layout
│   ├── cli.mjs                # Terminal daily bookmark generator
│   ├── data/
│   │   ├── anthology.mjs      # 5 bilingual humanities essays + Page 247 palimpsest layers
│   │   └── lexicon.mjs        # 18 untranslatable human emotion entries & prompts
│   └── studio/
│       ├── letterpress.mjs    # Vertical column wrapper, #note= codec & Canvas renderer
│       └── soundscape.mjs     # Native Web Audio rain, pen & chime synthesizer
└── test/
    └── marginalia.test.mjs    # Node built-in test runner suite
```

## License

[MIT](./LICENSE) © 2026 Shiori (栞) · Folio & Lantern Press
