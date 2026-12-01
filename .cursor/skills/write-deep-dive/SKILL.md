---
name: write-deep-dive
description: >-
  Writes a Deep Dive insight: proposes the parts list first, then after explicit
  approval writes the full article under docs/insights/deep-dive/. Each part
  covers what it is, what happens behind the scenes, and the call that matters,
  with a claim up front and a judgment in each part. Use when the user says
  "deep dive", "write deep dive", invokes /write-deep-dive or @write-deep-dive,
  or asks for a component-by-component walkthrough of a product or mechanism.
disable-model-invocation: true
---

# Write deep dive

Two-phase workflow. **Phase 1 proposes only. No files created.** Phase 2 writes the **full article** after explicit approval.

## Scope

**One subject per article.** A product or a mechanism. The reader already knows the names. After the piece, they can place each part and say what the call does.

**Folder:** `docs/insights/deep-dive/{YYYY-MM-DD}-{slug}/`. URL and frontmatter `slug:` stay without the date or the `deep-dive` prefix.

**Not this skill.** Decision guides, primers, architecture breakdowns, explainers, and executive pieces stay on `@write-insight`. A System Design companion stays on `@high-level-architecture`.

**Shape, not a source.** A third-party deep-dive post may suggest the bones (a map, then one section per part). It is not a source for endpoints, parameters, or behavior. Do not copy a follow-me intro, a full SDK walkthrough, or a subscribe close.

Open [reference.md](reference.md) before Phase 2 prose. Scaffold: [template.mdx](template.mdx).

## Related rules

| Rule | Scope |
| --- | --- |
| `insights-article-structure.mdc` | Deep dive open, body, close |
| `insights-tags.mdc` | Tag layers. `deep-dive` is required |
| `site-image-chrome.mdc` | G.A.I.N mark top left, `jitendersharma.dev` bottom right |
| `no-em-dash-content.mdc` | Prose, title, description |
| `collapsible-code-blocks-docs.mdc` | The call that matters, inside `<Details>` |
| `mermaid-spacing-docs.mdc` | `<br/>` after every mermaid fence; color every node |
| `no-links-to-draft-articles.mdc` | No inbound links while `draft: true` |
| `docs-link-direction.mdc` | Insights may link out to product docs. Never the reverse |
| `insights-homepage.mdc` | Deep Dive is its own tab once a post in the series is published |

Tag vocabulary: `docs/insights/tags.yml`.

## Invoke

- **`@write-deep-dive`** or **`/write-deep-dive`**, then the subject
- If the brief is a decision guide, primer, or explainer, stop and use `@write-insight`

---

## Phase 1 — Propose (no edits)

### 1. Name the subject

One product or one mechanism. If the brief covers two subjects, ask which article this is. Do not merge them.

### 2. Find the shorter companion

Search `docs/insights/**/*.mdx` for a published primer or decision guide on the same subject. Draft companions are plain text plus "(coming soon)". No link.

### 3. List the parts

Order the parts the way an architect places them. A part is a component, not a tutorial step. For each part, one line: what it is, and the call the section will show. If you have not read the docs yet, write **confirm in docs**. Do not invent an endpoint.

### 4. Propose identity

**Slug:** lowercase kebab-case, 3–6 words. No date, no `deep-dive` suffix.

**Date:** `YYYY-MM-DD` for `date:` and the folder. Use today's date unless the user gives one.

**Folder:** `docs/insights/deep-dive/{YYYY-MM-DD}-{slug}/`

**File:** `{slug}.mdx`. **PNG:** `{slug}.png` in that folder.

Check `slug:` collisions under `docs/insights`.

### 5. Propose tags

| Layer | Count | This series |
| --- | --- | --- |
| Domain | exactly 1 | best-fit pillar |
| Voice | exactly 1 | `arch`, unless the piece is a lesson (`lrn`) or a conviction (`pov`) |
| Topic | 1+ | `deep-dive` plus the subject tags (`agents`, `llm`, `policy`, …) |

Order: domain, voice, topic. Do not also tag `system-design` or `under-the-hood` unless the user asks.

### 6. Propose frontmatter

```yaml
slug: {slug}
title: {title}
description: "{one line; quote if it contains a colon}"
image: ./{slug}.png
tags:
  - {domain}
  - {voice}
  - deep-dive
  - {subject}
authors: [iamsharmajitender]
draft: true
date: {YYYY-MM-DD}
```

Always `draft: true`. Leave `homepage` unset so a published deep dive can appear on All and on the Deep Dive tab. Set `homepage: false` only if the user wants it off the All strip.

### 7. Propose the hero

| Field | Value |
| --- | --- |
| **Path** | `docs/insights/deep-dive/{YYYY-MM-DD}-{slug}/{slug}.png` |
| **Aspect** | 16:9 |
| **Concept** | The parts in order, with the call path visible. One line. |
| **Chrome** | Bake into GenerateImage. Empty padding top left for the G.A.I.N mark (white circle, hex wireframe, wordmark **G.A.I.N**, no slogan). Empty padding bottom right for **jitendersharma.dev**. No title or labels in those corners. Never `gain.inc`. Do not overlay chrome afterwards. |
| **Alt** | Short, no em dashes |

### 8. Present the proposal

```markdown
## Proposed deep dive: {title}

### Identity

| Field | Value |
| --- | --- |
| **Slug** | `{slug}` |
| **URL** | `/insights/{slug}` |
| **Folder** | `docs/insights/deep-dive/{YYYY-MM-DD}-{slug}/` |
| **Voice** | `{voice}` |
| **Status** | `draft: true` |

### Frontmatter

\`\`\`yaml
{full frontmatter}
\`\`\`

### Parts

| # | Part | What it is | Call to show |
| --- | --- | --- | --- |
| 1 | {name} | {one line} | {operation, or confirm in docs} |

### Claim

{one or two sentences}

### Map

| Section | What it settles |
| --- | --- |
| {part} | {question} |

### Companion

| Target | How |
| --- | --- |
| `/insights/{slug}` or plain text (coming soon) | `:::info[Builds on]` |

### Hero PNG

| Field | Value |
| --- | --- |
| **Alt** | {alt} |
| **Concept** | {one line} |
| **Chrome** | G.A.I.N mark top left, jitendersharma.dev bottom right, baked in |

```

### 9. Stop

**Reply `approve` to write the full article, or tell me what to change (slug, parts, claim). Say `abort` to cancel with no files created.**

Require **`approve`**. Vague approval is not approval.

---

## Abort

If the user says **`abort`**, **`cancel`**, **`quit`**, **`exit`**, or **`never mind`**: create nothing, confirm that no files changed, and stop.

---

## Phase 2 — Write the full article

Only after **`approve`**.

1. **Read current primary docs** for every approved part (vendor docs for a product, the spec for a protocol). Follow [reference.md](reference.md). Drop or correct any call the docs do not support. Say what you dropped in the summary.
2. **Create** `docs/insights/deep-dive/{YYYY-MM-DD}-{slug}/{slug}.mdx` from [template.mdx](template.mdx). Write the prose. Placeholders are not a finished article.
3. **`import Details`** after frontmatter when the article has a fenced call.
4. **Generate the hero** with GenerateImage, `aspect_ratio: "16:9"`, filename `{slug}.png`, saved beside the MDX. Description includes the approved concept, the title, the G.A.I.N palette (dark navy grid, blue / purple / orange), and the chrome from `site-image-chrome.mdc`. Leave the top-left and bottom-right corners empty of labels. Do not run an overlay script.
5. **Do not** add inbound links from published pages.
6. **Checklist**

| Check | Pass when |
| --- | --- |
| Folder and `slug:` | `docs/insights/deep-dive/{date}-{slug}/{slug}.mdx` |
| Tags | one domain, one voice, `deep-dive`, subject tags |
| Open | hook, `:::tip[THE CLAIM]`, `<!-- truncate -->`, `## How to read this` |
| Each part | what it is, behind the scenes, the call, one judgment paragraph |
| Close | one `:::tip[TAKEAWAY]`. `:::info[Builds on]` only for published targets |
| Code | call shape inside `<Details>`. No deploy script |
| Mermaid | colored nodes, `<br/>` after the fence |
| Prose | no em dashes |
| Hero | `{slug}.png` with chrome baked in |
| Draft | `draft: true`. No inbound links to this slug |

7. **Run** `node scripts/sync-published-routes.mjs`. The Deep Dive homepage tab stays hidden until a deep dive is published. Drafts do not fill it.
8. **Summarize:** path, parts written, any call you dropped because the docs did not support it, hero path, and that publish is `@remove-draft`.

Do not commit unless the user asks.

---

## Example

**User:** `/write-deep-dive AgentCore runtime, memory, and gateway`

**Phase 1:** one subject, a parts table, claim, hero spec. Wait for `approve`.

**User:** `approve`

**Phase 2:** read the current AWS docs for those parts, write the full MDX, generate the hero, run the checklist.
