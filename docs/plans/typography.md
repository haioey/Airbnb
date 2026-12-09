---
kind: typography
revision: 1
status: draft
source_url: https://www.figma.com/design/IQHZXtZVyTnT2kGpsUsgGm/Chung-Uen-Shan_testing-Airbnb-UI-Kit--Community-?node-id=208-3237&m=dev
typography_hash: pending
base_hash: pending
content_hash: pending
open_questions: 0
font_check: confirmed
---
# Student typography change plan — WITHDRAWN, do not apply

> **Withdrawn by the student on 2026-12-09. This plan is not prepared, not approved, and must not be applied.**
>
> `pnpm ds:apply-token-plan docs/plans/typography.md --prepare` rejected it: *"The Figma node in source_url is not one of the imported nodes (245:3518, 238:2153)."* Node `208:3237`, where the 22px title and the 18px/24px content values actually come from, was read by the prompt hook but never imported by `pnpm ds:figma`, and the kit's own conditions for running `ds:figma` on it were not met (that node declares no colour the kit lacks). Pointing `source_url` at an unrelated imported node just to satisfy the check would have falsified the provenance, so it was not done.
>
> The student was offered three ways forward — import node `208:3237`, stop and escalate, or drop the plan — and chose **"Drop it, use existing tokens"**. `status` is therefore set back to `draft` to mark it as not in force.
>
> Consequence: the Accordion uses `--text-title` (20px) for its title and `--text-body-1` (16px) with `--leading-normal` (1.5) for its content. Every resulting mismatch against the source is recorded in `docs/plans/components/Accordion.md` §6 and §9 Q-08. The analysis below is kept as the record of what was measured, in case a later revision imports that node.

Colour and typography plans do not carry the component-plan keys `source_kind` / `source_ref`. The header uses only this template's keys.

## Source and provenance

- Figma file `IQHZXtZVyTnT2kGpsUsgGm` (Chung Uen Shan — testing Airbnb UI Kit, Community), node `208:3237` "Accordion", read by the kit's prompt hook on 2026-12-09 10:53 into `node_modules/.cache/ds-figma/facts-IQHZXtZVyTnT2kGpsUsgGm-208-3237.md` and its variant files `208:3236` (State=Open, 628×242) and `208:3235` (State=Closed, 628×50). This node was read by the hook, not by `pnpm ds:figma`; the palette import nodes are `245:3518` (file `iKD8IHMEacPNp96WJn1nHx`) and `238:2153` (file `IQHZXtZVyTnT2kGpsUsgGm`).
- Declared Figma text style on this node: `Header/22pt Regular` — family "SF Pro", style Regular, size 22, weight 400, lineHeight 100, letterSpacing 0.
- The Open content block (`208:3154`) has **no** named text style; it is direct formatting: 18px with a 24px line box, family "SF Pro" Regular, plus one underlined line in "SF Pro" Medium (numeric weight 510 from the variable axis).

## Why a typography plan is needed

Component CSS may not contain raw px or a nearest-value guess. The Accordion needs a 22px title and 18px/24px body copy. The existing scale offers 12 / 14 / 16 / 18 / 20px, and the only existing 18px token (`--text-type-body-copy-18pt-semibold`) is bound to a different imported style with weight 590 and an "SF Pro"-first family. Reusing it would tie accordion body copy to that style's role, and `--text-title` (20px) would render the title 2px smaller than the source.

The template's supported names cannot express these values, so new names are required. The student was asked and chose **"Add new scale tokens"** (generic, reusable names) over accordion-scoped names and over editing `--text-title` / `--text-body-1`, which would have restyled Modal, Text, Badge, Button, Link and Notification as well.

## Chosen family and roles

The student was asked which family the new tokens should use and chose **"Keep system-ui"**. `--font-sans` (`system-ui, -apple-system, 'Segoe UI', sans-serif`) is therefore **not changed**, and no new family token is added. `my-assets/typo/` contains no font files, and the student is on Windows where "SF Pro" is not installed, so declaring SF Pro would only add a fallback step with no visible effect on this machine. Sizes and weights match the source exactly; the family is the platform's own.

<!-- typography-mappings:start -->
| Existing CSS token | Figma style name | Field | Source value | Unit / reference confirmation | Reason |
|---|---|---|---|---|---|
| `--text-heading` (new name) | Header/22pt Regular | size | 22 | `-` (direct value; extracted CSS is `text-[22px]` on nodes 208:3152 and 208:3145) | Accordion title. No existing token is 22px; `--text-title` is 20px. New generic step so later parts (e.g. the FAQ screen's 22px intro) can reuse it. |
| `--text-body-lg` (new name) | none — direct formatting | size | 18 | `-` (direct value; extracted CSS is `text-[18px]` on node 208:3154) | Accordion Open content paragraph. `--text-type-body-copy-18pt-semibold` is also 18px but is bound to the imported Body Copy/18pt Semibold style (weight 590, "SF Pro" family) — a different role, so it is not reused. |
| `--leading-body-lg` (new name) | none — direct formatting | lineHeight | 24px on an 18px size = 1.333 | px confirmed from source: `leading-[24px]` together with `text-[18px]`; 24 ÷ 18 = 1.333 (multiplier) | Accordion Open content line box. `--leading-normal` (1.5) gives 27px and `--leading-tight` (1.25) gives 22.5px; neither reproduces the source's 24px. |
<!-- typography-mappings:end -->

## Explicitly not changed

- `--font-sans` stays `system-ui, -apple-system, 'Segoe UI', sans-serif`; no "SF Pro" family token is added (student decision).
- `--text-body-2`, `--text-body-1`, `--text-title`, `--leading-tight`, `--leading-normal` keep their current values, so no other part is restyled by this plan.
- Weights use tokens that already exist: the title's 400 is `--font-weight-regular`; the underlined content line's numeric 510 is taken from the Figma style name "SF_Pro:Medium", so it maps to `--font-weight-medium` (500) by name rather than by rounding a number.
- The title's line-height is deliberately **not declared**, so CSS `normal` applies. Evidence: the declared text style says `lineHeight: 100`, but the extracted CSS says `leading-[normal]`, and only `normal` (≈19–26px box for 22px) is consistent with the measured State=Closed height of 50px (≈26 title box + 24 gap + 1 rule). `lineHeight: 100` would give 22 + 24 + 1 = 47px. The measured geometry wins; this conflict is recorded rather than resolved silently.
- The Button part (node `238:2153`) needs no typography plan: its 16px/590 and 13px/590 labels are already covered by the generated `--text-type-body-copy-16pt-semibold`, `--text-type-body-copy-13pt-semibold` and their `--font-weight-*` tokens, and it keeps `--font-sans` for the same reason as above.

## Questions

| Question | Options and impact | Student answer | Status |
|---|---|---|---|
| Representative font, roles and line-height unit | "Add new scale tokens" (new generic names, nothing existing changes) / "Add accordion-scoped tokens" / "Change existing tokens" (restyles 6 other parts) | Q: How should I get the exact 22px and 18px/24px values? → A: "Add new scale tokens" (chosen in chat) | closed |
| Family for the new tokens | "Keep system-ui" / "SF Pro first, accordion only" / "SF Pro globally" | Q: Which family should the new type tokens use? → A: "Keep system-ui" (chosen in chat) | closed |
| Line-height unit for the 18px content | px in source (`leading-[24px]`), so the multiplier is 24 ÷ 18 = 1.333 | Recorded from the source; no ambiguity to resolve | closed |

## Student confirmation (font_check)

The chosen family is `--font-sans` = `system-ui, -apple-system, 'Segoe UI', sans-serif`, which is the computer's own default font rather than a file in `my-assets/typo/` (that folder holds only its README). The student is asked whether the font shows as Loaded in Storybook → Foundation → Typography, or is their computer's default; `font_check` becomes `confirmed` only after they choose "Yes".

- Question asked: "Does the font show as Loaded in Storybook → Foundation → Typography (or is it your computer's default font)?", with the address `http://localhost:6006/` — Storybook was already running for this project, so no second instance was started and the port was not changed.
- Q: Does the font show as Loaded in Storybook → Foundation → Typography? → A: "Yes" (chosen in chat, 2026-12-09). `font_check` set to `confirmed` on that answer only.

## Application order

1. The colour roles in `docs/plans/tokens.md` revision 2 are approved and applied first (`border-subtle`, `focus-ring`, `surface-disabled`).
2. Then `pnpm ds:apply-token-plan docs/plans/typography.md --prepare` fixes the source, base-token and content hashes and shows the changed values. That command does not approve anything.
3. The AI summarises the changed values in chat and asks "Approve revision 1" / "Change something".
4. Only after the student picks approval does the AI set `status: approved` (that one line) and run the same command without `--prepare`. `.ds/typography.json` stores the reasoning and `ds:tokens` regenerates the CSS; no JSON or CSS is hand-edited.

Restoring the defaults is the student's own action: `pnpm ds:reset-typography` in an interactive terminal, then typing the confirmation. The AI never runs it.
