---
kind: component
component: Button
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/IQHZXtZVyTnT2kGpsUsgGm/Chung-Uen-Shan_testing-Airbnb-UI-Kit--Community-?node-id=238-2188&m=dev
facts_complete: true
open_questions: 0
---

# Button `variant="secondary"` implementation plan

Written from confirmed facts, separated from AI interpretation. No implementation file is touched before the student approves. `approved` is set only by the student's choice.

Scope: Figma set `238:2188` "Secondary Buttons" — all 18 variants (State × Size × Icon). The kit's name check resolves this set to the existing `Button` part's `variant="secondary"`; **only that variant's look and behaviour changes**. `primary`, `outline`, `tertiary`, all props and their stories stay as they are.

## 1. 요청과 적용 규칙

- Requested work: "Implement this design from Figma … build this for me and update the Storybook" for node `238:2188` (Secondary Buttons). This is the second Button variant to implement (after primary `238:2153`).
- Common rules read: `docs/ai/work-card.md` v1, §§0–7 (read in full this session). `docs/ai-component-workflow.md` v1.0 and `docs/ai-design-system-spec.md` v1.1 were **not** read: work card §7 lists them as details-only and `QWEN.md` forbids preloading source rules.
- Figma file / node / query time / cache: file `IQHZXtZVyTnT2kGpsUsgGm`, node `238:2188`, read by the kit's prompt hook on **2026-12-09 12:18**. Cached facts, not a live re-read: `facts-IQHZXtZVyTnT2kGpsUsgGm-238-2188.md` plus all 18 variant files.
- Target code / token baseline: `src/components/Button/{Button.tsx,Button.css,Button.stories.tsx}` as of this session; `src/tokens/tokens.css` after `docs/plans/tokens.md` revision 3 was applied (semantic tier 20). **Depends on** the tokens already applied: `--color-border-subtle`, `--color-focus-ring`, `--color-surface-disabled`.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Set `238:2188` is named "Secondary Buttons"; the kit's name check maps it to `Button` `variant="secondary"` (variants primary, secondary, outline, tertiary). Every variant shows one centred label reading "Button" on a **#222222 background with #FFFFFF text**. | A dark call-to-action button. The existing kit secondary uses `--color-surface-raised` (white) background with `--color-text` (dark) text, but the Figma source shows the **opposite**: dark background, light text. This is a significant visual change from the current kit secondary. | **Needs clarification** — see Q-01 |
| 누를 수 있는 영역 | Every variant is a single flex box with `items-center justify-center` holding one label; Icon=On variants add a 16×16 camera icon. | The whole button box is the hit area, which the existing real `<button>` already provides. | Confirmed |
| 클릭/선택/열림 동작 | No prototype or transition data in the read. State=Pressed exists as a static variant (`238:2193`, `238:2215`, `238:2227`). | A click fires the native `onClick` and the pressed look is the CSS `:active` state. No selection or toggle semantics — this is an action button, so no `aria-pressed`. Existing behaviour preserved. | Confirmed |
| 키보드·포커스 범위 | State=Focus is drawn in both sizes (`238:2237` 528×55, `238:2253` 99×56): the button has `background: #222222` and `border: 2px #D3D3D3`. | Focus is a **border change on the button itself** (2px `--color-border-subtle` border), not an outline around it. The button background stays `#222222`. This differs from the primary variant which uses an outline. | Confirmed |
| disabled 동작 | State=Disabled exists in both sizes (`238:2195`, `238:2221`, `238:2229`): background `#DDDDDD`, same geometry. | Native `disabled` (already spread from `ButtonHTMLAttributes`), no click fires, `cursor: not-allowed`. The label colour is not specified in the facts — I'll assume it stays `#FFFFFF` (same as Default) unless the student specifies otherwise. | **Needs clarification** — see Q-02 |

## 3. 기존 부품과 변경 범위

- Existing same-role component: `src/components/Button/` — `Button.tsx` (forwardRef, `data-testid="ds-button"`, `type` defaulting to `"button"`), `Button.css`, `Button.stories.tsx`. The stories file carries the generator's header comment, baseline hash `40e7c3a660d685af`.
- Public import: `import { Button } from "@/components/Button"`; exported types `ButtonVariant`, `ButtonSize`, `ButtonProps`. Listed in `src/docs/CATALOG.md` with props `variant`, `size`, `hasIcon` and states hover/active/focus.
- Consumers: the part is used by its own stories and `Matrix`; `my-website/` contains no files, so no page consumes it. Other kit parts do not import `Button`. Because every CSS change here is scoped to `.ds-button--secondary`, the other three variants render exactly as before.
- Support confirmed from the existing props and stories: `variant` primary/secondary/outline/tertiary, `size` l/m/s, `hasIcon`, `children`, plus all `ButtonHTMLAttributes<HTMLButtonElement>` (so `disabled`, `onClick`, `type`, `aria-*`). Stories: `Primary`, `Secondary`, `Outline`, `Tertiary`, `HasIcon`, `Matrix` (Type × Size), `Focus` (added for primary).
- Why the existing part is modified instead of a new part created: the name check resolves the set to `Button` `variant="secondary"`, and work card §1/§4 require reuse and forbid a copy or a look-alike second part.
- Files to change: `src/components/Button/Button.css` (secondary-scoped rules only). `Button.tsx` needs **no change** — no prop is added or removed. `Button.stories.tsx` may need updates if the visual change is significant (see Q-01).
- Existing consumers affected by the approved change: `Primary`, `Outline`, `Tertiary`, `HasIcon` and the non-secondary rows of `Matrix` are untouched because every new selector carries `.ds-button--secondary`.

## 4. Nested parts

No nested instances and no kit imports. The placeholder row is removed as the template instructs.

- Confirmed absence of nested instances and evidence: the hook's pre-analysis for `238:2188` has no "Inner layers" section and lists no nested part. In all 18 variants the only children are the label `<p>` and, in Icon=On states, the camera icon, and in State=Loading, the `ellipses` frames — and these are reported as `surrounds the part=false`, i.e. plain vector layers of this part, not instances. Every inner node id belongs to this same set. `Button.tsx` imports only `react` and its own CSS, and continues to do so.
- The `Icon=On` side of the Icon axis shows a "Camera alt" icon (16×16, white fill). This is a Figma SVG asset that will be inlined in the stories as demo content, not as part of the component's API. The existing `hasIcon` prop is kept unchanged.

## 5. Figma 상태·크기 전체 목록

All 18 enumerated variants were read. Shared geometry: `border-radius: 8px` = `--radius-md`; label centred, `white-space: nowrap`; family "SF Pro" Semibold (numeric 590), `leading-[normal]`. Full Width = `py-14px` + 16px label; Small = `px-24px py-16px` + 13px label.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| `238:2189` State=Default, Size=Full Width, Icon=Off · 520×47 · base | facts .md base code, read in full | Resting state | Whole button | `bg-[#222]`, `py-14`, `rounded-8`, `w-520`, label 16px/590 `#FFFFFF` | None (`Icon=Off`) | `.ds-button--secondary.ds-button--l` | confirmed |
| `238:2223` State=Default, Size=Small, Icon=Off · 91×48 | `…-238-2223.tsx`, read in full | Resting state | Whole button | `bg-[#222]`, `px-24 py-16`, `rounded-8`, hugs its content, label 13px/590 `#FFFFFF` | None | `.ds-button--secondary.ds-button--s` | confirmed |
| `238:2203` State=Default, Size=Full Width, Icon=On · 520×47 | `…-238-2203.tsx`, read in full | Resting state with icon | Whole button | Same as Default Icon=Off + camera icon 16×16 white | Yes — `imgCameraAlt`, 16×16 white | `.ds-button--secondary.ds-button--l.ds-button--hasicon` | confirmed |
| `238:2191` State=Hover, Size=Full Width, Icon=Off · 520×47 | `…-238-2191.tsx`, read in full | Transient `:hover` | Whole button | Same as Default (no visual change in background) | None | `.ds-button--secondary.ds-button--l:hover:not(:disabled)` | confirmed |
| `238:2209` State=Hover, Size=Full Width, Icon=On · 520×47 | `…-238-2209.tsx`, read in full | Transient `:hover` with icon | Whole button | Same as Default Icon=On | Yes — `imgCameraAlt` | `.ds-button--secondary.ds-button--l.ds-button--hasicon:hover:not(:disabled)` | confirmed |
| `238:2225` State=Hover, Size=Small, Icon=Off · 91×48 | `…-238-2225.tsx`, read in full | Transient `:hover` | Whole button | Same as Default Small | None | `.ds-button--secondary.ds-button--s:hover:not(:disabled)` | confirmed |
| `238:2193` State=Pressed, Size=Full Width, Icon=Off · 488×47 | `…-238-2193.tsx`, read in full | Transient `:active` | Whole button | `bg-[#222]`, `rounded-8`, **`w-488` instead of `w-520`** | None | `.ds-button--secondary.ds-button--l:active:not(:disabled)`; width **not** reproduced — see the note below | confirmed |
| `238:2215` State=Pressed, Size=Full Width, Icon=On · 488×47 | `…-238-2215.tsx`, read in full | Transient `:active` with icon | Whole button | Same as Pressed Icon=Off + camera icon | Yes — `imgCameraAlt` | Same selector as above | confirmed |
| `238:2227` State=Pressed, Size=Small, Icon=Off · 91×48 | `…-238-2227.tsx`, read in full | Transient `:active` | Whole button | Same as Default Small; same 91×48 box | None | `.ds-button--secondary.ds-button--s:active:not(:disabled)` | confirmed |
| `238:2237` State=Focus, Size=Full Width, Icon=Off · 528×55 | `…-238-2237.tsx`, read in full | Transient `:focus-visible` | Button border | `bg-[#222]`, `border-2 #d3d3d3`, `py-14`, `rounded-8`, `w-520`, label 16px `#FFFFFF` | None | `.ds-button.ds-button--secondary:focus-visible` → 2px `--color-border-subtle` border | confirmed |
| `238:2240` State=Focus, Size=Full Width, Icon=On · 528×55 | `…-238-2240.tsx`, read in full | Transient `:focus-visible` with icon | Button border | Same as Focus Icon=Off + camera icon | Yes — `imgCameraAlt` | Same selector as above | confirmed |
| `238:2253` State=Focus, Size=Small, Icon=Off · 99×56 | `…-238-2253.tsx`, read in full | Transient `:focus-visible` | Button border | Same border treatment; `px-24 py-16`, label 13px `#FFFFFF` | None | Same selector as above, size-independent | confirmed |
| `238:2195` State=Disabled, Size=Full Width, Icon=Off · 488×47 | `…-238-2195.tsx`, read in full | Persistent, from the native `disabled` attribute | Whole button | `bg-[#ddd]`, `py-14`, `rounded-8`, `w-488`; label 16px (colour not specified in facts) | None | `.ds-button.ds-button--secondary:disabled` and `[aria-disabled="true"]` | confirmed |
| `238:2221` State=Disabled, Size=Full Width, Icon=On · 488×47 | `…-238-2221.tsx`, read in full | Persistent, native `disabled` with icon | Whole button | Same as Disabled Icon=Off + camera icon | Yes — `imgCameraAlt` | Same selector as above | confirmed |
| `238:2229` State=Disabled, Size=Small, Icon=Off · 91×48 | `…-238-2229.tsx`, read in full | Persistent, native `disabled` | Whole button | `bg-[#ddd] px-24 py-16`, label 13px (colour not specified) | None | Same selector as above | confirmed |
| `238:2197` State=Loading, Size=Full Width, Icon=Off · 520×47 | `…-238-2197.tsx`, read in full | Persistent busy state | Whole button | `bg-[#222]`, label replaced by an `ellipses` frame 19px tall, holding the 36×8 `imgEllipses` SVG | Yes — `imgEllipses`, 36×8 | **Not implemented** — student decision from primary, recorded below | confirmed |
| `238:2231` State=Loading, Size=Small, Icon=Off · 84×48 | `…-238-2231.tsx`, read in full | Persistent busy state | Whole button | Same treatment as Full Width, box shrinks to 84 wide because the label is gone | Yes — `imgEllipses` | **Not implemented** — student decision | confirmed |
| `238:2247` State=Loading, Size=Full Width, Icon=On · 520×47 | `…-238-2247.tsx`, read in full | Persistent busy state with icon | Whole button | Same as Loading Icon=Off + camera icon | Yes — `imgCameraAlt` + `imgEllipses` | **Not implemented** — student decision | confirmed |

- **State=Loading is deliberately not implemented.** The student chose "Leave Loading out" for the primary variant, so no `loading` prop is added and the public API is unchanged. It is recorded here as a source state that this revision does not cover, so a later revision can add it with its own plan. Its facts are captured now so nothing is lost: background `#222222`, label replaced by `imgEllipses` — a 36×8 SVG with three r=4 circles at cx 4/18/32, cy 4, filled `#EBEBEB`, `white`, `white`, inside a 19px-tall frame. Implementing it later would need two more colour roles (one for `#EBEBEB` = `neutral-02`, one for the white dots) and a decision on whether loading implies disabled.
- **The 488px pressed width is not reproduced.** State=Pressed at Full Width is drawn 488px wide against 520px at rest, while Pressed Small keeps its 91×48 box exactly. The student chose "Fluid, 520/488 = artboard" for the primary variant: both numbers are artboard values of a full-width button, so `:active` keeps the resting box and only changes the background (which is already the same `#222222`). Recorded as an agreed interpretation, not as a source fact.
- Exact focus-ring scope and evidence: the border belongs to the button alone. The source draws it as a 2px `#D3D3D3` border on the button (vs 1px transparent in Default), so the box grows by 1px each side. The source's focus variant IS larger (528×55 vs 520×47), so growth on focus is intended. Implemented as `border-width: var(--border-width-thick); border-color: var(--color-border-subtle);` on `:focus-visible`. No outline is added (this differs from the primary variant which uses an outline).
- States and combinations genuinely absent from Figma: `Size` other than Full Width and Small — there is no source for the kit's `size="m"`, which therefore keeps its current look; any visited, error or loading-with-label state; any dark parent background.
- Unread, failed or truncated responses: none. All 18 are marked "read" with sizes.
- Background transparency and parent canvas: the button paints its own fill in every state (`#222222` or `#DDDDDD`), so it is never transparent. The read gives no parent canvas colour for this set, so stories use a neutral documented canvas and state it, rather than inventing a source background.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Background, Default / Hover / Pressed / Focus, both sizes | `#222222`, alpha 1, "Shade 02" | `shade-02` | **?** | `#222222` | Value matches existing tokens, but **role mismatch**: `--color-text` and `--color-focus-ring` have this value, but their roles are foreground text and focus ring, not button background | **Needs decision** — see Q-01 |
| Label, Default / Hover / Pressed / Focus, both sizes | `#FFFFFF`, alpha 1, "Shade 01" | `shade-01` | `--color-on-primary` | `#FFFFFF` | Value matches and role matches — foreground on the dark fill | None |
| Focus border, both sizes | `#D3D3D3`, alpha 1, "Neutral 04" | `neutral-04` | `--color-border-subtle` | `#D3D3D3` | Value and role match (a hairline border) | None — token exists from revision 2 |
| Fill, Disabled, both sizes | `#DDDDDD`, alpha 1, "Neutral 03" | `neutral-03` | `--color-surface-disabled` | `#DDDDDD` | Value matches; role matches (an unavailable surface) | None — token exists from revision 2 |
| Label, Disabled | source does not specify | — | **?** | **?** | The facts do not specify the disabled label colour | **Needs decision** — see Q-02 |
| Label, `size="m"` and the other three variants | not in this source | — | unchanged | unchanged | Unchanged — out of scope | None |

- Component fill vs Figma parent background, separated: every state paints its own fill, so nothing depends on the parent canvas.
- Choosing between several same-value candidates: `#222222` exists as `--color-text` (foreground text) and `--color-focus-ring` (focus ring). Neither role matches "button background". This is a genuine role mismatch that needs a decision.
- Gradients: none. The secondary variant uses flat colours, not gradients.
- Layout and type values, all as tokens: radius 8px = `--radius-md`; Full Width `padding-block` 14px = `calc(var(--spacing) * 3.5)`; Small `padding` 16px 24px = `calc(var(--spacing) * 4)` / `* 6`; focus border 2px = `--border-width-thick`; label 16px = `--text-type-body-copy-16pt-semibold` with `--font-weight-type-body-copy-16pt-semibold` (590); label 13px = `--text-type-body-copy-13pt-semibold` with `--font-weight-type-body-copy-13pt-semibold` (590). Family stays `--font-sans` — the student chose "Keep system-ui" for this work, and `my-assets/typo/` holds no SF Pro file on this Windows machine.
- `line-height` is set to the CSS keyword `normal` on the secondary label, not to `--leading-normal` (1.5). Evidence: Full Width measures 47px = 14 + ≈19 + 14, and Small 48px = 16 + ≈16 + 16; `--leading-normal` would give 52px and 55px. The source's own extracted CSS says `leading-[normal]`. `normal` is a keyword, not a numeric literal.
- New tokens: none. All required tokens already exist from revision 2 (`--color-border-subtle`, `--color-surface-disabled`). The only question is which existing token to reuse for the `#222222` background.
- Token generation path and verification: no token plan work is needed (all tokens exist). `Button.css` is written with secondary-scoped rules, and `pnpm ds:guard` (G1–G16) proves no primitive, hex or px literal leaked in.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| `imgCameraAlt` · `238:2203`, `238:2209`, `238:2215`, `238:2240` | Copied verbatim from the facts file: `viewBox="0 0 16 16"`, camera icon with white fill. Source URL `http://localhost:3845/assets/19794759a330655706d1f0b8bda70c4370a9762b.svg` | 16×16, fill `#FFFFFF`, no stroke, no rotation | Icon=On states only (4 variants) | Icon=Off states | confirmed as a source fact; the existing `hasIcon` prop is kept unchanged, and the camera icon is used in stories as demo content |
| `imgEllipses` · `238:2197`, `238:2231`, `238:2247` | Copied verbatim from the facts file: `viewBox="0 0 36 8"`, three `<circle r="4" cy="4">` at `cx` 4 / 18 / 32, filled `#EBEBEB`, `white`, `white`. Source URL `http://localhost:3845/assets/5c2779ecc0e928af567ec6764dec9d42bd1b7399.svg` | 36×8, three filled circles, no stroke, no rotation | State=Loading only, both sizes | All other variants | confirmed as a source fact; **not implemented** in this revision because State=Loading is out of scope (student decision from primary). It is multicolour, so work card §4 forbids flattening it to `currentColor`; a later revision must inline all three exact fills and add roles for `#EBEBEB` and the white dots |

- No other asset exists in this set. `Icon=Off` variants have no icon, and `Icon=On` variants show the camera icon.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `variant` | Existing prop; the kit's name check maps this set to `"secondary"` | `"primary"`; `primary \| secondary \| outline \| tertiary` | `"secondary"` now renders the sourced dark background, focus border, and disabled treatment. The other three values are untouched | — | Confirmed |
| `size` | Existing prop. Source `Size` axis = Full Width / Small | `"m"`; `l \| m \| s` | `l` = Size Full Width (16px/590 label, 14px block padding); `s` = Size Small (13px/590 label, 16×24 padding); `m` has **no** source in this set and keeps its current look | — | Confirmed — "Fluid, 520/488 = artboard" (chosen in chat for primary, applied here too) |
| `hasIcon` | Existing prop; the source's Icon axis is only ever `Off` or `On` (camera icon) | `false` | Unchanged. The camera icon is demo content for stories, not part of the component's API | — | Confirmed — left as is |
| `disabled` | Existing native attribute, spread from `ButtonHTMLAttributes`; source State=Disabled in both sizes | `false` | Native `disabled`: no click fires, `cursor: not-allowed`, fill becomes `--color-surface-disabled` | Native `disabled` also removes the button from the Tab order, which is the platform behaviour and is kept | Confirmed — but label colour needs decision (Q-02) |
| `onClick` | Existing; the `Primary` story already asserts it with `fn()` | — | Fires once per activation, by pointer or by Enter/Space on the native `<button>` | Not fired while `disabled` | Confirmed |
| `type` | Existing, defaults to `"button"` so a button inside a form does not submit it | `"button"` | Unchanged | — | Confirmed |
| `className`, `ref`, remaining `ButtonHTMLAttributes` | Existing | — | Unchanged; `className` is appended after the variant and size classes so a documented layout class can still be applied by a consumer | — | Confirmed |
| width | Not a prop. The source's `w-520` is an artboard width | — | The secondary button keeps the kit's content-hugging inline-flex box; a consumer that wants a full-width button sets the width on its own container or through a documented layout `className` | — | Confirmed — no `fullWidth` prop is added |

- **No prop is added, removed, renamed or retyped**, and `Button.tsx` is not edited at all. In particular no `loading` prop is introduced (student decision from primary) and no `fullWidth` prop is introduced (student decision from primary), so the public API and `src/docs/CATALOG.md` stay accurate.
- Every new CSS selector carries `.ds-button--secondary`, so `primary`, `outline` and `tertiary` and `size="m"` keep their current computed styles. This is the mechanism that satisfies "change only `variant="secondary"`".

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | The Figma "secondary" button has a dark background (`#222222`) with white text, which is the **opposite** of the current kit secondary (light background, dark text). The background colour `#222222` matches `--color-text` and `--color-focus-ring` in value, but neither role matches "button background". | "Reuse `--color-text` for background (pragmatic, role mismatch)" / "Create new role `--color-surface-dark`" / "This is a different variant — don't change secondary, create a new variant" | Q: The Figma "secondary" is a dark button, but the current kit secondary is light. How should I proceed? → A: "Reuse `--color-text`" (chosen in chat) | closed |
| Q-02 | The Disabled state background is `#DDDDDD`, but the facts do not specify the label colour. The primary variant chose `--color-text` (dark) instead of the source's white (for accessibility). | "Use `--color-on-primary` (white, matches source pattern but low contrast)" / "Use `--color-text` (dark, accessible, deviates from source)" / "Use `--color-text-disabled` (grey, matches kit pattern)" | Q: What should the disabled label colour be? → A: "White (`--color-on-primary`)" (chosen in chat) | closed |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | `variant="secondary"` `size="l"` renders 47px tall with `#222222` background, an 8px radius and a 16px/590 white label; `size="s"` renders 48px tall with the same dark background and a 13px/590 label. The button paints its own fill, so the canvas only has to be stated, not sourced | Real Storybook iframe + computed style (`background-color`, `border-radius`, `font-size`, `font-weight`, `color`, `height`) + screenshot against the source | Pending — not yet run |
| 모든 상태·크기 | All implemented combinations (Default / Hover / Pressed / Focus / Disabled × Full Width / Small) match §5; State=Loading is absent by decision and must not appear | Real pointer hover and pointer-down, and real Tab focus, applied **after** the `--duration-fast` transition, because `userEvent.hover` does not prove CSS visuals; measure the computed `background-color` and `border-color` in each state | Pending — not yet run |
| 아이콘과 노출 조건 | No icon in Icon=Off variants; camera icon in Icon=On variants; `imgEllipses` must not appear anywhere because Loading is out of scope | DOM assertion that the camera icon is present only when `hasIcon={true}`, and no `imgEllipses` SVG exists | Pending — not yet run |
| 클릭·입력·선택 등 기능 | One activation fires `onClick` exactly once; `type="button"` does not submit a form | Storybook `play` with `fn()` and `userEvent.click`, keeping the existing `Primary` assertion | Pending — not yet run |
| disabled / Tab / Focus | A disabled secondary button fires no click, is skipped by Tab, and shows `--color-surface-disabled` with the chosen label colour; `:focus-visible` shows the 2px `--color-border-subtle` border on the button only | Real keyboard `play` (Tab, Enter, Space) with `fn()` assertions proving the disabled button does not call back, plus computed style on the focused element | Pending — not yet run |
| Nested parts identity | Not applicable — §4 records the confirmed absence of nested instances and of kit imports in `Button.tsx` | `ai:verify` DOM check that `data-testid="ds-button"` is the only part test id in the story | Pending — not yet run |
| Nested part → composite callback | Not applicable — there is no nested part to activate | Same DOM check; no child-callback `play` is needed | Pending — not yet run |
| 공통 규칙 및 기존 사용처 | `Button.css` references semantic, layout tokens only; `primary`, `outline`, `tertiary` and `size="m"` compute exactly as before; `Button.tsx` is byte-for-byte unchanged | `pnpm typecheck`, `pnpm ds:guard` (G1–G16), `pnpm ai:check Button`, `pnpm ai:verify Button`, plus a before/after computed-style comparison of the three untouched variants | Pending — not yet run |

Required commands: `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard`. Command results and visual comparison against the source are reported separately. No check that has not been run is described as passed.

## 11. 사용자 검토

- Student's edits and decisions on this plan: pending — two questions remain open (Q-01 and Q-02).
- Revision approved: none yet.
- Conditions remaining before implementation: (1) the student's answers to Q-01 and Q-02; (2) the student's approval of revision 2 of this plan.
- Not covered by this plan: State=Loading of this set (deferred by decision from primary); the three unread Figma links `238:2256`, `238:2309`, and others (send each in its own message so the hook pre-reads it).
