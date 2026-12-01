# Deep dive reference

Read this before writing Phase 2 prose.

## Who it is for

An architect who already knows the product or mechanism by name. They need to place each part and say what the call does. They do not need a tour of why the category exists.

## What a part contains

Use this order inside every `##` part. Prose, not a stack of identical headings, unless a heading makes the call easier to find.

1. **What it is.** The job of this part in one or two paragraphs. What sits next to it, and what people confuse it with.
2. **What happens behind the scenes.** What the platform or protocol does when the call arrives: session, isolation, handoff, scale, or failure. Add a mermaid diagram when more than two actors are in the sequence. Color every node (`mermaid-spacing-docs.mdc`) and put `<br/>` after the fence.
3. **The call that matters.** One operation. Name it. Say what the caller sends and what comes back. Put the shape in `<Details>` (`collapsible-code-blocks-docs.mdc`). A request and response pair is enough. A client program that deploys, configures, and invokes is a tutorial. Leave it out.
4. **Judgment.** One paragraph. Where this part belongs, or what not to treat it as. No second `:::tip` inside the part.

## The map

`## How to read this` is a table. One row per part. The second column is the question that part settles, not a recap of the heading.

## Sources

Read the current primary docs for each part before writing: the vendor's documentation for a product, the specification for a protocol. A blog post, including one the user linked as a shape sample, does not establish an endpoint, a field, or a default.

If the docs do not show the call you proposed, omit that call and say so in the Phase 2 summary. Do not fill the gap from memory.

## Leave out

- A follow-me or subscribe opening or close
- A multi-file SDK walkthrough
- Install steps, IAM setup tours, and "deploy in five lines"
- A second summary that repeats the claim and every judgment

## Close

One `:::tip[TAKEAWAY]` paragraph: how the parts fit, and the placement choice the reader should be able to make.

`:::info[Builds on]` only when the companion insight is published. A draft companion is a name plus "(coming soon)", with no link.

## Voice

State the placement. Name the boundary. Prefer a sentence a reviewer can argue with over a feature list.
