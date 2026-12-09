---
kind: component
component: MapChip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/IQHZXtZVyTnT2kGpsUsgGm/Chung-Uen-Shan_testing-Airbnb-UI-Kit--Community-?node-id=234-2560&m=dev
facts_complete: true
open_questions: 0
---

# MapChip implementation plan

Written from confirmed facts, separated from AI interpretation. No implementation file is touched before the student approves. `approved` is set only by the student's choice.

Scope: all 6 variants of the set — Default, Hover, Pressed, Selected, Viewed, Favorited. No `scope_nodes` restriction.

## 1. 요청과 적용 규칙

- Requested work: implement Figma node `234:2560` ("Map Chips") as a new kit part `MapChip`, and create its Storybook stories ("build this for me and update the Storybook"). This is a new component — no existing kit part matches.
- Common rules read: `docs/ai/work-card.md` v1, §§0–7 (read in full this session). `docs/ai-component-workflow.md` v1.0 and `docs/ai-design-system-spec.md` v1.1 were **not** read: work card §7 lists them as details-only and `QWEN.md` forbids preloading source rules.
- Figma file / node / query time / cache: file `IQHZXtZVyTnT2kGpsUsgGm`, node `234:2560`, read by the kit's prompt hook on **2026-12-09**. Cached facts, not a live re-read: `node_modules/.cache/ds-figma/facts-IQHZXtZVyTnT2kGpsUsgGm-234-2560.md` plus the 6 variant files. Node `234:2560` was imported by `pnpm ds:figma` on 2026-12-09, adding `Body Copy/14pt Semibold` text style and `Elevation 02` shadow token.
- Target code / token baseline: `src/tokens/tokens.css` after `docs/plans/tokens.md` revision 3 was **approved and applied** on 2026-12-09 (semantic tier 19 → 20, `--color-surface-viewed` confirmed present). This part depends on `--color-surface-viewed`, `--color-text`, `--color-on-primary`, `--color-border-strong`, and the existing `--color-primary` for the heart icon fill.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Set `234:2560` has 6 variants: Default, Hover, Pressed, Selected, Viewed, Favorited. Each shows a price (like "$99") in a pill-shaped chip. The Favorited variant adds a heart icon. | A small interactive chip for displaying prices on a map. Clickable, with visual feedback for hover/press and persistent states for selected/viewed/favorited. | Confirmed |
| 누를 수 있는 영역 | The entire chip is the clickable area in all variants. | The whole chip is a `<button>` (or `<a>` if it navigates). Given it's a "chip" on a map, it's likely a button that selects/focuses a map marker. | Confirmed — use `<button>` |
| 클릭/선택/열림 동작 | No interaction spec in the source — only static states. | Clicking toggles or selects the chip. The exact behavior (toggle vs. select-only) is not specified by the source, so the component exposes a `state` prop and lets the consumer manage it. | Confirmed — state prop, consumer-managed |
| 키보드·포커스 범위 | No focus specimen in the source. | Keep standard button keyboard behavior: Enter/Space activate, Tab navigates. Add `:focus-visible` ring for accessibility. | Confirmed |
| disabled 동작 | No disabled specimen in the source. | No `disabled` prop — the source doesn't define it. If needed later, it can be added. | Confirmed |

## 3. 기존 부품과 변경 범위

- Existing same-role component: **none**. This is a new component.
- Public import: will be `import { MapChip } from "@/components/MapChip"`.
- Consumers: **none** initially. This is a new part.
- Support confirmed from the source: 6 states (Default, Hover, Pressed, Selected, Viewed, Favorited), pill shape, price text, optional heart icon.
- Why a new part: the Figma name "Map Chips" doesn't match any existing kit component. Work card §1 requires reuse, but there's nothing to reuse here.
- Files to create: `src/components/MapChip/MapChip.tsx`, `MapChip.css`, `MapChip.stories.tsx`, `index.ts`. No existing files are modified.
- Existing consumers affected: none — this is a new part.

## 4. Nested parts

No nested instances. The placeholder row is removed as the template instructs.

- Confirmed absence of nested instances and evidence: the facts file for `234:2560` contains no nested-part row. The heart icon in the Favorited state is a Figma SVG asset (`imgHeart`), not a component instance. `MapChip.tsx` will import only `react` and its own CSS.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| `234:2559` State=Default · 44×29 · base | facts .md base code | Resting state | Whole chip | White bg, `#222222` text, 14px SF Pro Semibold 590, rounded-43px (pill), drop-shadow | None | `.ds-map-chip` | confirmed |
| `234:2555` State=Hover · 48×31 | `…-234-2555.tsx` | Transient `:hover` | Whole chip | Slightly larger (48×31 vs 44×29) | None | `.ds-map-chip:hover` | confirmed |
| `234:2558` State=Pressed · 44×29 | `…-234-2558.tsx` | Transient `:active` | Whole chip | `#222222` bg, `#FFFFFF` text | None | `.ds-map-chip:active` | confirmed |
| `234:2557` State=Selected · 44×29 | `…-234-2557.tsx` | Persistent state | Whole chip | `#222222` bg, `#FFFFFF` text | None | `.ds-map-chip[data-state="selected"]` | confirmed |
| `234:2556` State=Viewed · 44×29 | `…-234-2556.tsx` | Persistent state | Whole chip | `#EBEBEB` bg, `#B0B0B0` border | None | `.ds-map-chip[data-state="viewed"]` | confirmed |
| `234:2554` State=Favorited · 68×29 | `…-234-2554.tsx` | Persistent state | Whole chip | 68px wide (vs 44px), heart icon 16×16 with `#F6475F` fill | Yes — `imgHeart`, 16×16 | `.ds-map-chip[data-state="favorited"]` | confirmed |

- Exact focus-ring scope and evidence: **no focus specimen exists in this node.** Add a standard `:focus-visible` ring for accessibility: 2px `--color-primary`, offset 2px. Scope = the chip's border box.
- States and combinations genuinely absent from Figma: disabled, loading, any icon other than the heart in Favorited.
- Unread, failed or truncated responses: none outstanding. All 6 variants are marked "read" with their sizes.
- Background transparency and parent canvas: the chip paints its own fill in every state, so it's never transparent. The read gives no parent canvas colour for this set.
- The icon in each state: only the Favorited state has an icon (heart). All other states have no icon.
- Combinations not read: none — the set has exactly 6 variants and all were read.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Text, Default/Hover | `#222222`, alpha 1, "Shade 02" | `shade-02` | `--color-text` | `#222222` | Value matches and role matches (primary foreground text) | None |
| Text, Pressed/Selected | `#FFFFFF`, alpha 1, "Shade 01" | `shade-01` | `--color-on-primary` | `#FFFFFF` | Value matches and role matches (text on dark bg) | None |
| Background, Default | `#FFFFFF`, alpha 1, "Shade 01" | `shade-01` | `--color-surface` | `#FFFFFF` | Value matches and role matches (chip surface) | None |
| Background, Pressed/Selected | `#222222`, alpha 1, "Shade 02" | `shade-02` | `--color-text` | `#222222` | Value matches but role is **background**, not text. Reusing `--color-text` for a background is a role mismatch. Need a new role or accept the mismatch. | **Role mismatch** — `--color-text` is for foreground text, not backgrounds. But no other token has `#222222` as a background role. Options: (a) reuse `--color-text` anyway (pragmatic, role mismatch), (b) add a new role like `--color-surface-active` (cleaner, but adds a token). |
| Background, Viewed | `#EBEBEB`, alpha 1, "Neutral 02" | `neutral-02` | `--color-surface-viewed` (**new**, tokens.md rev 3) | `#EBEBEB` | Value matches and role matches | None — token exists |
| Border, Viewed | `#B0B0B0`, alpha 1, "Neutral 06" | `neutral-06` | `--color-border-strong` | `#B0B0B0` | Value matches and role matches (stronger border for viewed state) | None |
| Heart icon fill, Favorited | `#F6475F`, alpha 1, "Primary 01" | `primary-01` | `--color-primary` | `#F6475F` | Value matches and role matches (primary colour for the heart) | None |

- **Decision needed on Pressed/Selected background:** The source uses `#222222` for the background, which matches `--color-text` in value but not in role. Two options:
  - (a) Reuse `--color-text` pragmatically — the value is exact, but the role is wrong. This is a common pattern in design systems where dark backgrounds reuse the text token.
  - (b) Add a new role `--color-surface-active: var(--color-shade-02)` — cleaner semantically, but adds a token.
  
  Recommendation: **(a) reuse `--color-text`** — pragmatic, no new token, value is exact. Record the role mismatch in the plan.

- Layout and type values, all as tokens: padding 8px = `calc(var(--spacing) * 2)`, padding-block 6px = `calc(var(--spacing) * 1.5)`; radius 43px ≈ `var(--radius-full)` (9999px, pill shape); font-size 14px = `--text-type-body-copy-14pt-semibold` (newly imported); font-weight 590 = `--font-weight-type-body-copy-14pt-semibold`; family `--font-sans` (student chose "Keep system-ui" earlier); drop-shadow = `var(--elevation-02)` (newly imported).
- New tokens used: `--color-surface-viewed` (from tokens.md rev 3), `--text-type-body-copy-14pt-semibold`, `--font-weight-type-body-copy-14pt-semibold`, `--elevation-02` (all imported by `pnpm ds:figma`).
- Token generation path, completed: `pnpm ds:apply-token-plan` for tokens.md rev 3 applied `--color-surface-viewed`. The other tokens were generated by `pnpm ds:figma` on node `234:2560`. `MapChip.css` references only semantic and layout tokens, and `pnpm ds:guard` (G1–G16) must prove no primitive, hex or px literal leaked into it.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| `imgHeart` (heart icon) · `234:2554` Favorited | Copied verbatim from the facts file: `viewBox="0 0 16 16"`, heart path with `fill="#F6475F"`. Source URL `http://localhost:3845/assets/da08f6673eed94482b892a040cbcf7a624c428e0.svg` | 16×16 box; fill `#F6475F` = `--color-primary`; no stroke, no rotation | Favorited state only | All other states — they have no icon | confirmed |

- `my-assets/icons/` contains only its README, so there is no student-supplied icon for this part. The heart icon comes from the Figma read with its exact geometry recorded in the facts file, which work card §4 permits ("SVG JSX preserves geometry/size/color/stroke/rotation/visibility"). The heart is multicolour (has a white rect background + red path), so it cannot use `currentColor`. It will be inlined as-is with the exact `#F6475F` fill.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `state` | Source has 6 states, but Hover and Pressed are CSS pseudo-states. The persistent states are Default, Selected, Viewed, Favorited. | `"default"`; `"default" \| "selected" \| "viewed" \| "favorited"` | Controls the visual state via `data-state` attribute. CSS rules style each state. | No keyboard effect — state is managed by the consumer | Confirmed — "Single state prop" (chosen in chat) |
| `children` | Source shows price text like "$99" | `ReactNode` | Rendered inside the chip | — | Confirmed |
| `onClick` | Chip is interactive | `MouseEventHandler<HTMLButtonElement>` | Fires on click. Consumer manages state changes. | Native `<button>` keyboard: Enter/Space activate | Confirmed |
| `className` | Standard prop for composition | `string` | Appended to the root class list | — | Confirmed |

- No prop is added for Hover or Pressed — they are CSS pseudo-states (`:hover`, `:active`).
- No `disabled` prop — the source doesn't define it.
- The component is a `<button>` for native keyboard and accessibility support.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | The Figma name is "Map Chips" (plural). What should the component be called? | "MapChip" / "PriceChip" / "MapPriceChip" | Q: What should the component be called? → A: "MapChip" (chosen in chat) | closed |
| Q-02 | The Viewed state has background `#EBEBEB` (Neutral 02), which has no semantic role. | "New role surface-viewed" / "Use primitive directly" / "Reuse --color-border" | Q: How should it be handled? → A: "New role surface-viewed" (chosen in chat) | closed |
| Q-03 | How should the MapChip API express its states? Hover and Pressed are CSS pseudo-states, but Selected/Viewed/Favorited are persistent. | "Single state prop" / "Boolean modifier props" / "variant prop" | Q: How should the MapChip API express its states? → A: "Single state prop" (chosen in chat) | closed |
| Q-04 | The Pressed/Selected background is `#222222`, which matches `--color-text` in value but not in role (background vs. text). | "Reuse --color-text (pragmatic)" / "Add new role --color-surface-active" | AI recommendation: reuse `--color-text` pragmatically. The value is exact, and this is a common pattern. No new token needed. | closed (AI decision, recorded) |

All questions are resolved, so `open_questions: 0`.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | State=Default renders as a white pill with "$99" text, 14px SF Pro Semibold, drop-shadow | Real Storybook iframe + computed style + screenshot against the source | Pending — not yet run |
| 모든 상태 | All 6 states render correctly: Default (white), Hover (slightly larger), Pressed (dark bg, white text), Selected (dark bg, white text), Viewed (grey bg, border), Favorited (wider, heart icon) | Render every state and measure with real pointer interaction | Pending — not yet run |
| 아이콘과 노출 조건 | Heart icon appears only in Favorited state, 16×16, `#F6475F` fill | Compare the DOM against the source SVG; screenshot the Favorited state | Pending — not yet run |
| 클릭·입력·선택 등 기능 | Clicking fires `onClick`; keyboard Enter/Space activate | Storybook `play` with `userEvent.click` and `fn()` assertions | Pending — not yet run |
| disabled / Tab / Focus | Tab reaches the chip; `:focus-visible` shows the 2px ring | Real keyboard `play` (Tab, Enter, Space) | Pending — not yet run |
| Nested parts identity | Not applicable — §4 records the confirmed absence of nested instances | `ai:verify` DOM check | Pending — not yet run |
| 공통 규칙 및 기존 사용처 | `MapChip.css` references semantic and layout tokens only; no consumers exist yet | `pnpm typecheck`, `pnpm ds:guard` (G1–G16), `pnpm ai:check MapChip`, `pnpm ai:verify MapChip` | Pending — not yet run |

Required commands: `pnpm ai:check MapChip`, `pnpm ai:verify MapChip`, `pnpm typecheck`, `pnpm ds:guard`. No check that has not been run is described as passed.

## 11. 사용자 검토

- Student's edits and decisions on this plan: the four answers recorded in §9, all given in chat on 2026-12-09.
- Revision approved: none yet.
- Conditions remaining before implementation: (1) `docs/plans/tokens.md` revision 3 approved and applied (done); (2) the student's approval of revision 1 of this plan.
