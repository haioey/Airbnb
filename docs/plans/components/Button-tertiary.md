---
kind: component
component: Button
revision: 3
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/IQHZXtZVyTnT2kGpsUsgGm/Chung-Uen-Shan_testing-Airbnb-UI-Kit--Community-?node-id=238-2256&m=dev
facts_complete: true
open_questions: 1
---

# Button `variant="tertiary"` implementation plan

Written from confirmed facts, separated from AI interpretation. No implementation file is touched before the student approves. `approved` is set only by the student's choice.

Scope: Figma set `238:2256` "Tertiary Buttons" — all 18 variants (State × Size × Icon). The kit's name check resolves this set to the existing `Button` part's `variant="tertiary"`; **only that variant's look and behaviour changes**. `primary`, `secondary`, `outline`, all props and their stories stay as they are.

## 1. 요청과 적용 규칙

- Requested work: "Implement this design from Figma … build this for me and update the Storybook" for node `238:2256` (Tertiary Buttons). This is the third Button variant to implement (after primary `238:2153` and secondary `238:2188`).
- Common rules read: `docs/ai/work-card.md` v1, §§0–7 (read in full this session).
- Figma file / node / query time / cache: file `IQHZXtZVyTnT2kGpsUsgGm`, node `238:2256`, read by the kit's prompt hook on **2026-12-10**. Cached facts, not a live re-read: `facts-IQHZXtZVyTnT2kGpsUsgGm-238-2256.md` plus all 18 variant files.
- Target code / token baseline: `src/components/Button/{Button.tsx,Button.css,Button.stories.tsx}` as of this session; `src/tokens/tokens.css` after `docs/plans/tokens.md` revision 3 was applied (semantic tier 20). **Depends on** the tokens already applied: `--color-border-subtle`, `--color-focus-ring`, `--color-surface-disabled`.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Set `238:2256` is named "Tertiary Buttons"; the kit's name check maps it to `Button` `variant="tertiary"` (variants primary, secondary, outline, tertiary). Every variant shows one centred label reading "Button" on a **transparent background with #222222 border and #222222 text**. | A minimal, text-only button with a border. Hover/Pressed/Focus states add a subtle background overlay (rgba(34,34,34,0.05)). | Confirmed |
| 누를 수 있는 영역 | Every variant is a single flex box with `items-center justify-center` holding one label; Icon=On variants add a 16×16 icon. | The whole button box is the hit area, which the existing real `<button>` already provides. | Confirmed |
| 클릭/선택/열림 동작 | No prototype or transition data in the read. State=Pressed exists as a static variant. | A click fires the native `onClick` and the pressed look is the CSS `:active` state. Existing behaviour preserved. | Confirmed |
| 키보드·포커스 범위 | State=Focus is drawn in both sizes (`238:2294` 520×47, `238:2283` 91×48): the button has `background: rgba(34,34,34,0.05)` and the same border. | Focus adds the subtle background overlay (same as hover/pressed). No border change, no outline. | Confirmed |
| disabled 동작 | State=Disabled exists in both sizes (`238:2257`, `246:6117`, `238:2307`): background `#DDDDDD`, text `#FFFFFF`. | Native `disabled` (already spread from `ButtonHTMLAttributes`), no click fires, `cursor: not-allowed`. The label is `#FFFFFF` (white) on `#DDDDDD` (grey), matching the secondary variant's disabled state. | Confirmed |

## 3. 기존 부품과 변경 범위

- Existing same-role component: `src/components/Button/` — `Button.tsx`, `Button.css`, `Button.stories.tsx`.
- Public import: `import { Button } from "@/components/Button"`.
- Consumers: the part is used by its own stories and `Matrix`; no page consumes it.
- Why the existing part is modified: the name check resolves the set to `Button` `variant="tertiary"`, and work card §1/§4 require reuse.
- Files to change: `src/components/Button/Button.css` (tertiary-scoped rules only). `Button.tsx` needs **no change**.
- Existing consumers affected: `primary`, `secondary`, `outline` and `size="m"` are untouched because every new selector carries `.ds-button--tertiary`.

## 4. Nested parts

No nested instances. The placeholder row is removed as the template instructs.

- Confirmed absence: the facts file contains no nested-part row. The Icon=On variants show a camera icon (Figma SVG asset), not a component instance. `Button.tsx` imports only `react` and its own CSS.

## 5. Figma 상태·크기 전체 목록

All 18 enumerated variants were read. Shared geometry: `border-radius: 8px` = `--radius-md`; label centred, `white-space: nowrap`; family "SF Pro" Semibold (numeric 590), `leading-[normal]`. Full Width = `py-14px` + 16px label; Small = `px-24px py-16px` + 13px label.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| `238:2271` State=Default, Size=Full Width, Icon=Off · 520×47 · base | facts .md base code | Resting state | Whole button | `border: 1px #222222`, `bg: transparent`, `py-14`, `rounded-8`, `w-520`, label 16px/590 `#222222` | None | `.ds-button--tertiary.ds-button--l` | confirmed |
| `238:2273` State=Default, Size=Small, Icon=Off · 91×48 | `…-238-2273.tsx` | Resting state | Whole button | `border: 1px #222222`, `bg: transparent`, `px-24 py-16`, `rounded-8`, label 13px/590 `#222222` | None | `.ds-button--tertiary.ds-button--s` | confirmed |
| `238:2285` State=Default, Size=Full Width, Icon=On · 520×47 | `…-238-2285.tsx` | Resting state with icon | Whole button | Same as Default Icon=Off + icon 16×16 | Yes — `imgIcons`, 16×16 | `.ds-button--tertiary.ds-button--l.ds-button--hasicon` | confirmed |
| `238:2275` State=Hover, Size=Full Width, Icon=Off · 520×47 | `…-238-2275.tsx` | Transient `:hover` | Whole button | `bg: rgba(34,34,34,0.05)`, same border and text | None | `.ds-button--tertiary.ds-button--l:hover:not(:disabled)` | confirmed |
| `238:2277` State=Hover, Size=Small, Icon=Off · 91×48 | `…-238-2277.tsx` | Transient `:hover` | Whole button | `bg: rgba(34,34,34,0.05)` | None | `.ds-button--tertiary.ds-button--s:hover:not(:disabled)` | confirmed |
| `238:2288` State=Hover, Size=Full Width, Icon=On · 520×47 | `…-238-2288.tsx` | Transient `:hover` with icon | Whole button | `bg: rgba(34,34,34,0.05)` + icon | Yes — `imgIcons` | `.ds-button--tertiary.ds-button--l.ds-button--hasicon:hover:not(:disabled)` | confirmed |
| `238:2279` State=Pressed, Size=Full Width, Icon=Off · 489×47 | `…-238-2279.tsx` | Transient `:active` | Whole button | `bg: rgba(34,34,34,0.05)`, **`w-489` instead of `w-520`** | None | `.ds-button--tertiary.ds-button--l:active:not(:disabled)`; width **not** reproduced | confirmed |
| `238:2281` State=Pressed, Size=Small, Icon=Off · 91×48 | `…-238-2281.tsx` | Transient `:active` | Whole button | `bg: rgba(34,34,34,0.05)`; same 91×48 box | None | `.ds-button--tertiary.ds-button--s:active:not(:disabled)` | confirmed |
| `238:2291` State=Pressed, Size=Full Width, Icon=On · 489×47 | `…-238-2291.tsx` | Transient `:active` with icon | Whole button | `bg: rgba(34,34,34,0.05)` + icon | Yes — `imgIcons` | Same selector as above | confirmed |
| `238:2294` State=Focus, Size=Full Width, Icon=Off · 520×47 | `…-238-2294.tsx` | Transient `:focus-visible` | Whole button | `bg: rgba(34,34,34,0.05)`, same border | None | `.ds-button.ds-button--tertiary:focus-visible` | confirmed |
| `238:2296` State=Focus, Size=Full Width, Icon=On · 520×47 | `…-238-2296.tsx` | Transient `:focus-visible` with icon | Whole button | `bg: rgba(34,34,34,0.05)` + icon | Yes — `imgIcons` | Same selector as above | confirmed |
| `238:2283` State=Focus, Size=Small, Icon=Off · 91×48 | `…-238-2283.tsx` | Transient `:focus-visible` | Whole button | `bg: rgba(34,34,34,0.05)` | None | Same selector as above, size-independent | confirmed |
| `238:2257` State=Disabled, Size=Full Width, Icon=Off · 520×47 | `…-238-2257.tsx` | Persistent, from the native `disabled` attribute | Whole button | `bg: #DDDDDD`, `border: none`, label 16px `#FFFFFF` | None | `.ds-button.ds-button--tertiary:disabled` and `[aria-disabled="true"]` | confirmed |
| `246:6117` State=Disabled, Size=Full Width, Icon=Off · 520×47 | `…-246-6117.tsx` | Persistent, native `disabled` (duplicate) | Whole button | Same as `238:2257` | None | Same selector as above | confirmed |
| `238:2307` State=Disabled, Size=Small, Icon=Off · 91×48 | `…-238-2307.tsx` | Persistent, native `disabled` | Whole button | `bg: #DDDDDD`, `border: none`, label 13px `#FFFFFF` | None | Same selector as above | confirmed |
| `238:2259` State=Loading, Size=Full Width, Icon=Off · 520×47 | `…-238-2259.tsx` | Persistent busy state | Whole button | `bg: #DDDDDD`, label replaced by `imgEllipses` 36×8 | Yes — `imgEllipses` | **Not implemented** — student decision from primary | confirmed |
| `238:2265` State=Loading, Size=Small, Icon=Off · 84×47 | `…-238-2265.tsx` | Persistent busy state | Whole button | Same treatment, box shrinks to 84 wide | Yes — `imgEllipses` | **Not implemented** | confirmed |
| `238:2299` State=Loading, Size=Full Width, Icon=On · 520×47 | `…-238-2299.tsx` | Persistent busy state with icon | Whole button | `bg: #DDDDDD` + icon + ellipses | Yes — `imgIcons` + `imgEllipses` | **Not implemented** | confirmed |

- **State=Loading is deliberately not implemented.** The student chose "Leave Loading out" for the primary variant.
- **The 489px pressed width is not reproduced.** The student chose "Fluid, 520/488 = artboard" for the primary variant.
- Exact focus-ring scope and evidence: the tertiary variant has **no border change or outline on focus** — it only adds the subtle background overlay (same as hover/pressed). This differs from primary (outline) and secondary (border change).
- States and combinations genuinely absent from Figma: `size="m"` (no source); any visited, error state; any dark parent background.
- Unread, failed or truncated responses: none. All 18 are marked "read".
- Background transparency and parent canvas: the button paints its own fill in every state, so it is never transparent.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Border, Default / Hover / Pressed / Focus, both sizes | `#222222`, alpha 1, "Shade 02" | `shade-02` | `--color-text` | `#222222` | Value matches and role matches (border uses text colour) | None |
| Background, Default, both sizes | transparent | — | transparent | transparent | Matches: the source paints no background in Default | None |
| Background, Hover / Pressed / Focus, both sizes | `rgba(34,34,34,0.05)` | `shade-02` at 5% opacity | **?** | `rgba(34,34,34,0.05)` | Value is exact, but **no semantic token exists** for this hover overlay | **Needs decision** — see Q-01 |
| Label, Default / Hover / Pressed / Focus, both sizes | `#222222`, alpha 1, "Shade 02" | `shade-02` | `--color-text` | `#222222` | Value matches and role matches | None |
| Fill, Disabled, both sizes | `#DDDDDD`, alpha 1, "Neutral 03" | `neutral-03` | `--color-surface-disabled` | `#DDDDDD` | Value matches and role matches | None — token exists from revision 2 |
| Label, Disabled, both sizes | `#FFFFFF`, alpha 1, "Shade 01" | `shade-01` | `--color-on-primary` | `#FFFFFF` | Value matches and role matches (text on disabled surface) | None |

- Component fill vs Figma parent background, separated: every state paints its own fill (or transparent), so nothing depends on the parent canvas.
- Choosing between several same-value candidates: `#222222` exists as `--color-text` (foreground text) and `--color-focus-ring` (focus ring). For the border, `--color-text` is chosen because the role matches (border uses the text colour).
- Gradients: none. The tertiary variant uses flat colours and a transparent background.
- Layout and type values, all as tokens: radius 8px = `--radius-md`; Full Width `padding-block` 14px = `calc(var(--spacing) * 3.5)`; Small `padding` 16px 24px = `calc(var(--spacing) * 4)` / `* 6`; border 1px = `--border-width-thin`; label 16px = `--text-type-body-copy-16pt-semibold` with `--font-weight-type-body-copy-16pt-semibold` (590); label 13px = `--text-type-body-copy-13pt-semibold` with `--font-weight-type-body-copy-13pt-semibold` (590). Family stays `--font-sans`.
- `line-height` is set to the CSS keyword `normal` on the tertiary label. Evidence: Full Width measures 47px = 14 + ≈19 + 14.
- New tokens: **one needed** for the hover overlay (see Q-01). All other tokens already exist.
- Token generation path and verification: if Q-01 is resolved by adding a new token, the token plan must be updated and applied before this part's CSS is written. `Button.css` is written with tertiary-scoped rules, and `pnpm ds:guard` (G1–G16) proves no primitive, hex or px literal leaked in.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| `imgIcons` · `238:2285`, `238:2288`, `238:2291`, `238:2296` | Picture asset (PNG), 16×16. Source URL `http://localhost:3845/assets/a652064d47e2d671bb79d9712e1c9831d43e3a67.png` | 16×16, picture format | Icon=On states only (4 variants) | Icon=Off states | confirmed as a source fact; the existing `hasIcon` prop is kept unchanged, and the icon is used in stories as demo content |
| `imgEllipses` · `238:2259`, `238:2299` | Copied verbatim: `viewBox="0 0 36 8"`, three `<circle r="4" cy="4">` at `cx` 4 / 18 / 32, filled `#EBEBEB`, `white`, `white`. Source URL `http://localhost:3845/assets/5c2779ecc0e928af567ec6764dec9d42bd1b7399.svg` | 36×8, three filled circles | State=Loading only, Full Width | All other variants | confirmed as a source fact; **not implemented** in this revision |
| `imgEllipses` · `238:2265` | Copied verbatim: `viewBox="0 0 36 12"`, same three circles but in a 36×12 box | 36×12, three filled circles | State=Loading only, Small | All other variants | confirmed as a source fact; **not implemented** |

- `my-assets/icons/` contains only its README, so there is no student-supplied icon. The Icon=On variants show a picture asset (PNG), not an SVG. The existing `hasIcon` prop is kept unchanged.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `variant` | Existing prop; the kit's name check maps this set to `"tertiary"` | `"primary"`; `primary \| secondary \| outline \| tertiary` | `"tertiary"` now renders the sourced transparent background with border, hover overlay, and disabled treatment. The other three values are untouched | — | Confirmed |
| `size` | Existing prop. Source `Size` axis = Full Width / Small | `"m"`; `l \| m \| s` | `l` = Size Full Width (16px/590 label, 14px block padding); `s` = Size Small (13px/590 label, 16×24 padding); `m` has **no** source in this set and keeps its current look | — | Confirmed — "Fluid, 520/489 = artboard" (chosen in chat for primary, applied here too) |
| `hasIcon` | Existing prop; the source's Icon axis is only ever `Off` or `On` (picture icon) | `false` | Unchanged. The picture icon is demo content for stories, not part of the component's API | — | Confirmed — left as is |
| `disabled` | Existing native attribute, spread from `ButtonHTMLAttributes`; source State=Disabled in both sizes | `false` | Native `disabled`: no click fires, `cursor: not-allowed`, fill becomes `--color-surface-disabled`, label becomes `--color-on-primary` | Native `disabled` also removes the button from the Tab order | Confirmed |
| `onClick` | Existing | — | Fires once per activation | Not fired while `disabled` | Confirmed |
| `type` | Existing, defaults to `"button"` | `"button"` | Unchanged | — | Confirmed |
| `className`, `ref`, remaining `ButtonHTMLAttributes` | Existing | — | Unchanged | — | Confirmed |
| width | Not a prop | — | The tertiary button keeps the kit's content-hugging inline-flex box | — | Confirmed — no `fullWidth` prop is added |

- **No prop is added, removed, renamed or retyped**, and `Button.tsx` is not edited at all.
- Every new CSS selector carries `.ds-button--tertiary`, so `primary`, `secondary`, `outline` and `size="m"` keep their current computed styles.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | The Hover/Pressed/Focus states use `rgba(34,34,34,0.05)` as the background overlay. This is `#222222` at 5% opacity, but there is no semantic token for this value. The primitive `--color-shade-02-5` exists but has no semantic role. | "Create new role `--color-surface-hover-overlay: rgba(34,34,34,0.05)`" / "Use `color-mix()` with existing tokens" / "Use the primitive directly (violates rules)" | Q: How should the hover overlay be handled? → **Pending** | **open** |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | `variant="tertiary"` `size="l"` renders 47px tall with transparent background, 1px `#222222` border, an 8px radius and a 16px/590 `#222222` label; `size="s"` renders 48px tall with the same border and a 13px/590 label | Real Storybook iframe + computed style (`background-color`, `border-color`, `border-width`, `border-radius`, `font-size`, `font-weight`, `color`, `height`) + screenshot against the source | Pending — not yet run |
| 모든 상태·크기 | All implemented combinations (Default / Hover / Pressed / Focus / Disabled × Full Width / Small) match §5; State=Loading is absent by decision and must not appear | Real pointer hover and pointer-down, and real Tab focus, applied **after** the `--duration-fast` transition; measure the computed `background-color` in each state | Pending — not yet run |
| 아이콘과 노출 조건 | No icon in Icon=Off variants; picture icon in Icon=On variants; `imgEllipses` must not appear anywhere because Loading is out of scope | DOM assertion that the icon is present only when `hasIcon={true}`, and no `imgEllipses` SVG exists | Pending — not yet run |
| 클릭·입력·선택 등 기능 | One activation fires `onClick` exactly once; `type="button"` does not submit a form | Storybook `play` with `fn()` and `userEvent.click` | Pending — not yet run |
| disabled / Tab / Focus | A disabled tertiary button fires no click, is skipped by Tab, and shows `--color-surface-disabled` with `--color-on-primary` label; `:focus-visible` shows the subtle background overlay (no border change, no outline) | Real keyboard `play` (Tab, Enter, Space) with `fn()` assertions proving the disabled button does not call back, plus computed style on the focused element | Pending — not yet run |
| Nested parts identity | Not applicable — §4 records the confirmed absence of nested instances | `ai:verify` DOM check that `data-testid="ds-button"` is the only part test id in the story | Pending — not yet run |
| Nested part → composite callback | Not applicable — there is no nested part to activate | Same DOM check; no child-callback `play` is needed | Pending — not yet run |
| 공통 규칙 및 기존 사용처 | `Button.css` references semantic, layout tokens only; `primary`, `secondary`, `outline` and `size="m"` compute exactly as before; `Button.tsx` is byte-for-byte unchanged | `pnpm typecheck`, `pnpm ds:guard` (G1–G16), `pnpm ai:check Button`, `pnpm ai:verify Button`, plus a before/after computed-style comparison of the three untouched variants | Pending — not yet run |

Required commands: `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard`. No check that has not been run is described as passed.

## 11. 사용자 검토

- Student's edits and decisions on this plan: pending — one question remains open (Q-01).
- Revision approved: none yet.
- Conditions remaining before implementation: (1) the student's answer to Q-01; (2) the student's approval of revision 3 of this plan.
- Not covered by this plan: State=Loading of this set (deferred by decision from primary); the two unread Figma links `237:2184` and others (send each in its own message so the hook pre-reads it).
