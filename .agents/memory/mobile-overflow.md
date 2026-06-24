---
name: Mobile horizontal overflow gotchas
description: Why mobile "content cut off / off-screen" bugs can be invisible to measurement, and the body min-width trap.
---

# Mobile horizontal overflow: hidden causes & measurement traps

**Rule:** Do not put a fixed `min-width` (e.g. `min-width: 320px`) on `body` for responsive sites. When the rendering container is narrower than that minimum (common in narrow embeds like the Replit editor preview pane on a phone), the body is forced wider than the viewport and the right edge gets clipped — looks like "content cut off everywhere."

**Why:** A user reported content going off-screen on mobile via the Replit preview pane. The site was genuinely responsive at 360px+, but `body { min-width: 320px }` forced overflow whenever usable width dropped below 320px (the preview pane is narrower than the full device).

**Measurement trap:** `overflow-x: hidden` on body *caps* `documentElement.scrollWidth` / `body.scrollWidth` at the client width, so a scrollWidth-vs-clientWidth check reports NO overflow even when content is being clipped. To find the real source, test at multiple narrow widths (e.g. 300/320/360) — overflow from a `min-width` only appears once the viewport drops below that value. `getBoundingClientRect()` geometry is generally reliable, but a forced body min-width makes the body itself (and all full-width children) the offenders.

**Also note:** the app-preview screenshot tool clamps to the requested viewport width, so true horizontal overflow (content past the right edge) is never captured — it always looks fine. Use a real headless browser (Playwright via the testing skill) to measure.

**How to apply:** For "off-screen on mobile" reports where screenshots look fine, drive Playwright at 300/320/360px and compare scrollWidth to clientWidth at each. Remove fixed body min-widths; rely on responsive layout to shrink gracefully.
