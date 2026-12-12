---
sidebar_position: 1
title: Folder Structure
description: 'How this book project is organized — docs, components, static assets.'
tags: [appendix, structure]
---

# Folder Structure

```
crochet-knitting-book/
├── docusaurus.config.ts      # Site config: title, plugins, theme
├── sidebars.ts               # Sidebar navigation (Book sidebar)
├── docs/                     # Book content (markdown)
│   ├── intro.md              # Welcome page
│   ├── part1-basics/         # Chapters 1–4
│   │   ├── chapter-01-tools-materials.md
│   │   ├── chapter-02-reading-patterns.md
│   │   ├── chapter-03-basic-stitches-crochet.md
│   │   └── chapter-04-basic-stitches-knitting.md
│   ├── part2-stitch-library/ # Chapters 5–8
│   │   ├── chapter-05-crochet-stitches.md
│   │   ├── chapter-06-knitting-stitches.md
│   │   ├── chapter-07-texture-stitches.md
│   │   └── chapter-08-colorwork-stitches.md
│   ├── part3-techniques/     # Chapters 9–11
│   ├── └── part4-projects/   # Chapters 12–14
│   └── folder-structure.md   # This file
├── src/
│   ├── css/custom.css        # Custom styles (palette, dark mode)
│   └── components/           # Custom React components
│       ├── StitchDiagram/
│       ├── PatternCard/
│       ├── TechniqueCallout/
│       ├── StitchSwatch/
│       └── AbbreviationTooltip/
├── static/
│   ├── img/                  # Stitch diagrams & photos
│   │   ├── stitches/
│   │   ├── swatches/
│   │   └── projects/
│   └── downloads/
│       └── abbreviations.pdf
├── blog/                     # Optional blog posts
├── .gitignore
├── package.json
└── README.md
```

## Markdown Frontmatter Convention

Each doc file should start with:

```md
---
sidebar_position: 1
title: Chapter 1 — Tools & Materials
description: '...'
tags: [basics, tools, yarn]
---
```

Keep `sidebar_position` unique within its folder section.

---

That's it — you're ready to **stitch**! 🧶