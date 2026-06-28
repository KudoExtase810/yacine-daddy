# Blog post rules

Give the AI this file and ask it to generate a blog post. The output must be a single `.md` file you can drop into the project as-is.

## Frontmatter (required block at the very top, between `---`)
- `title` — required, string. Becomes the page `<h1>`
- `description` — short summary, 1–2 sentences
- `date` — `YYYY-MM-DD`
- `cover` — image path starting with `/` (e.g. `/1.jpg`). Must be a file that already exists in the project's public folder
- `author` — string

Example:
```
---
title: Les bases de la sécurité incendie
description: Un aperçu rapide des pratiques essentielles à adopter.
date: 2026-05-15
author: Équipe SIMAF
cover: /1.jpg
---
```

## Body
- Standard Markdown + GFM (tables, task lists, strikethrough supported)
- Do NOT include a `# Title` heading in the body — the title comes from frontmatter. Start headings at `##`
- Do NOT use raw HTML
- Image paths must start with `/` and point to a file that already exists in the public folder
- Links use standard markdown: `[text](https://...)`

## Output format
- Return only the contents of the `.md` file (frontmatter + body), nothing else — no surrounding code fences, no explanation
