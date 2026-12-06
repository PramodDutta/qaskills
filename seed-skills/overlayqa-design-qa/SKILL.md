---
name: "OverlayQA Design QA and WCAG Verification"
description: "Run automated visual design QA, WCAG 2.2 accessibility audits, Figma-to-live comparisons, and deployed fix verification from AI coding agents via the OverlayQA MCP server."
version: 1.0.0
author: OverlayQA
license: MIT
tags: [design-qa, visual-testing, accessibility, wcag, figma, mcp, ui-bugs]
testingTypes: [visual, accessibility, ui]
frameworks: [axe-core, mcp]
languages: [typescript, javascript, css, html]
domains: [web]
agents: [claude-code, cursor, github-copilot, windsurf, codex]
---

# OverlayQA Design QA and WCAG Verification

Use the OverlayQA MCP server (hosted OAuth at `https://api.overlayqa.com/mcp` or stdio via `npx -y @overlayqa/mcp@latest`) to audit rendered web pages, compare live builds against Figma frames, audit WCAG 2.2 accessibility with axe-core, and verify deployed UI fixes before closing tickets.

Note: OverlayQA is a visual Figma-overlay QA and WCAG auditing tool, not an accessibility overlay widget.

## Core Workflow

1. Resolve target project and page with `list_projects` and `list_pages`.
2. Run deterministic and visual checks (`scan_accessibility`, `scan_contrast`, Auto Review, or `compare_visual` against a Figma frame).
3. Inspect captured issues with `get_issue` (includes CSS selectors, computed styles, viewport metadata, and screenshots).
4. After applying code fixes and deploying to a public preview URL, run `verify_issue` to confirm the fix before closing.

## Links

- Open-source MIT MCP client and skill repo: https://github.com/OverlayQA/mcp
- MCP setup docs: https://overlayqa.com/mcp/
- Free no-signup WCAG 2.2 checker: https://overlayqa.com/accessibility-checker/
