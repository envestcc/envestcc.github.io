# envestcc.github.io

Personal blog of Chen Chen, built with [Astro](https://astro.build/).

## Local Development

```sh
pnpm install
pnpm dev
```

## Build & Check

```sh
pnpm check
pnpm build
pnpm preview
```

## Writing a New Post

Add a Markdown file under `src/content/posts/<slug>.md`:

```markdown
---
title: "Post Title"
date: 2026-12-21
category: "技术"
tags: ["Linux", "Systems"]
draft: false
description: "Short summary of the post."
---

Your content here. Inline math $E = mc^2$ and block math `$$...$$` are supported via KaTeX.
```
