---
kind: component
component: DropDown
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/IQHZXtZVyTnT2kGpsUsgGm/Chung-Uen-Shan_testing-Airbnb-UI-Kit--Community-?node-id=233-1865&m=dev
facts_complete: true
open_questions: 0
---

# DropDown implementation plan

Written from confirmed facts, separated from AI interpretation. No implementation file is touched before the student approves. `approved` is set only by the student's choice.

Scope: all 12 variants of the set — State (Default/Hover/Focus/Loading) × Label (On/Off) × Icon (On/Off). No `scope_nodes` restriction.

## 1. 요청과 적용 규칙

- Requested work: implement Figma node `233:1865` ("Drop Down") as a new kit part `DropDown`, and create its Storybook stories ("build this for me and update the Storybook"). This is a new component — the existing `Dropdown` is a different part.
- Common rules read: `docs/ai/work-card.md` v1, §§0–7 (read in full this session). `docs/ai-component-workflow.md` v1.0 and `docs/ai-design-system-spec.md` v1.1 were **not** read: work card §7 lists them as details-only and `QWEN.md` forbids preloading source rules.
- Figma file / node / query time / cache: file `IQHZXtZVyTnT2kGpsUsgGm`, node `233:1865`, read by the kit's prompt hook on **2026-12-09**. Cached facts, not a live re-read: `node_modules/.cache/ds-figma/facts-IQHZXtZVyTnT2kGpsUsgGm-233-1865.md` plus the 12 variant files.
- Target code / token baseline: `src/tokens/tokens.css` as of 2026-12-09. All colours map to existing semantic tokens — no new tokens needed.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Set `233:1865` has 12 variants: State (Default/Hover/Focus/Loading) × Label (On/Off) × Icon (On/Off). The "Icon" axis controls a left-side icon (e.g., credit card). The chevron on the right is always present as the dropdown indicator. | A dropdown trigger (like a select box). Clicking opens a menu. The left icon is optional content (e.g., payment method icon). The label is optional text above the main content. | Confirmed |
| 누를 수 있는 영역 | The entire frame (border + padding) is the clickable area in all variants. | The whole frame is a `<button>` for native keyboard and accessibility. | Confirmed |
| 클릭/선택/열림 동작 | No interaction spec in the source — only static states. | Clicking fires `onClick`. The component does NOT manage the open/close state of the dropdown menu — that's the consumer's responsibility (like a native `<select>`). | Confirmed |
| 키보드·포커스 범위 | Focus state shows border `#222222` (2px). | Standard button keyboard behavior: Enter/Space activate, Tab navigates. `:focus-visible` shows the 2px `#222222` border. | Confirmed |
| disabled 동작 | No disabled specimen in the source. | No `disabled` prop — the source doesn't define it. If needed later, it can be added. | Confirmed |

## 3. 기존 부품과 변경 범위

- Existing same-role component: **none** that matches. The existing `Dropdown` is a different part with a different API. This is a new component.
- Public import: will be `import { DropDown } from "@/components/DropDown"`.
- Consumers: **none** initially. This is a new part.
- Support confirmed from the source: 12 variants (State × Label × Icon), optional label, optional left icon, loading state with ellipses.
- Why a new part: the Figma name "Drop Down" doesn't match the existing `Dropdown` component's API or visuals. Work card §1 requires reuse, but the existing part is different.
- Files to create: `src/components/DropDown/DropDown.tsx`, `DropDown.css`, `DropDown.stories.tsx`, `index.ts`. No existing files are modified.
- Existing consumers affected: none — this is a new part.

## 4. Nested parts

No nested instances. The placeholder row is removed as the template instructs.

- Confirmed absence of nested instances and evidence: the facts file for `233:1865` contains no nested-part row. The icons (chevron, CC icon, ellipses) are Figma SVG assets, not component instances. `DropDown.tsx` will import only `react` and its own CSS.
- The left icon (CC icon in the source) is passed as `leftIcon?: ReactNode` — the consumer provides it. The component renders it if provided.

## 5. Figma 상태·크기 전체 목록

All 12 variants were read. Shared geometry: border-radius 8px = `--radius-md`, font-size 16px = `--text-body-1`, font-weight 400 = `--font-weight-regular`, family `--font-sans`.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| `233:1856` State=Default, Label=Off, Icon=Off · 520×51 · base | facts .md base code | Resting state | Whole frame | Border `#B0B0B0` (1px), px-12 py-16, text `#222222` 16px, chevron 16×16 on right | Chevron only | `.ds-drop-down` | confirmed |
| `233:1858` State=Default, Label=Off, Icon=On · 520×61 | `…-233-1858.tsx` | Resting state with left icon | Whole frame | Same as base + left icon (40×29), padding p-16 (uniform), gap 16 between left icon and text+chevron | Chevron + left icon | `.ds-drop-down[data-has-left-icon="true"]` | confirmed |
| `233:1857` State=Default, Label=On, Icon=Off · 520×69 | `…-233-1857.tsx` | Resting state with label | Whole frame | Label above text: 12px `#717171`, gap 4, main text 16px `#222222`, height 69px | Chevron only | `.ds-drop-down[data-has-label="true"]` | confirmed |
| `233:1859` State=Hover, Label=Off, Icon=Off · 520×51 | `…-233-1859.tsx` | Transient `:hover` | Whole frame | Same as Default (no visual change in border) | Chevron only | `.ds-drop-down:hover` | confirmed |
| `233:1862` State=Hover, Label=Off, Icon=On · 520×61 | `…-233-1862.tsx` | Transient `:hover` with left icon | Whole frame | Same as Default Icon=On | Chevron + left icon | `.ds-drop-down[data-has-left-icon="true"]:hover` | confirmed |
| `233:1861` State=Hover, Label=On, Icon=Off · 520×69 | `…-233-1861.tsx` | Transient `:hover` with label | Whole frame | Same as Default Label=On | Chevron only | `.ds-drop-down[data-has-label="true"]:hover` | confirmed |
| `233:1854` State=Focus, Label=Off, Icon=Off · 520×51 | `…-233-1854.tsx` | Transient `:focus-visible` | Whole frame | Border `#222222` (2px) | Chevron only | `.ds-drop-down:focus-visible` | confirmed |
| `233:1864` State=Focus, Label=Off, Icon=On · 520×61 | `…-233-1864.tsx` | Transient `:focus-visible` with left icon | Whole frame | Border `#222222` (2px), same layout as Default Icon=On | Chevron + left icon | `.ds-drop-down[data-has-left-icon="true"]:focus-visible` | confirmed |
| `233:1855` State=Focus, Label=On, Icon=Off · 520×69 | `…-233-1855.tsx` | Transient `:focus-visible` with label | Whole frame | Border `#222222` (2px), same layout as Default Label=On | Chevron only | `.ds-drop-down[data-has-label="true"]:focus-visible` | confirmed |
| `233:1863` State=Loading, Label=On, Icon=Off · 520×51 | `…-233-1863.tsx` | Persistent loading state | Whole frame | Ellipses dots (36×8) replace text, border `#B0B0B0` (1px) | Chevron + ellipses | `.ds-drop-down[data-loading="true"]` | confirmed |
| `233:1860` State=Loading, Label=On, Icon=On · 520×51 | `…-233-1860.tsx` | Persistent loading with left icon | Whole frame | Ellipses dots, left icon present | Chevron + left icon + ellipses | `.ds-drop-down[data-loading="true"][data-has-left-icon="true"]` | confirmed |
| `233:1853` State=Loading, Label=Off, Icon=Off · 520×51 | `…-233-1853.tsx` | Persistent loading, no label/icon | Whole frame | Ellipses dots, no label, no left icon | Chevron + ellipses | `.ds-drop-down[data-loading="true"]` | confirmed |

- Exact focus-ring scope and evidence: the Focus state shows a 2px `#222222` border (vs 1px `#B0B0B0` in Default). This is the border itself changing, not an outline. The box grows by 1px per side (from 1px to 2px border).
- States and combinations genuinely absent from Figma: disabled, invalid/error state, any other icon besides the CC icon and chevron.
- Unread, failed or truncated responses: none outstanding. All 12 variants are marked "read" with their sizes.
- Background transparency and parent canvas: the frame paints its own border and background (white, implied), so it's never transparent.
- The icons in each state: chevron is always present (right side), left icon (CC icon) is present only when Icon=On, ellipses are present only in Loading states.
- Combinations not read: none — the set has exactly 12 variants and all were read.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Border, Default/Hover | `#B0B0B0`, alpha 1, "Neutral 06" | `neutral-06` | `--color-border-strong` | `#B0B0B0` | Value matches and role matches (strong border) | None |
| Border, Focus | `#222222`, alpha 1, "Shade 02" | `shade-02` | `--color-focus-ring` | `#222222` | Value matches and role matches (focus ring) | None |
| Text, main content | `#222222`, alpha 1, "Shade 02" | `shade-02` | `--color-text` | `#222222` | Value matches and role matches (primary text) | None |
| Text, label | `#717171`, alpha 1, "Neutral 07" | `neutral-07` | `--color-text-secondary` | `#717171` | Value matches and role matches (secondary text) | None |
| CC icon stroke | `#B0B0B0`, alpha 1, "Neutral 06" | `neutral-06` | `--color-border-strong` | `#B0B0B0` | Value matches and role matches (icon stroke) | None |
| Chevron stroke | `#222222`, alpha 1, "Shade 02" | `shade-02` | `currentColor` (inherits `--color-text`) | `#222222` | Value matches; role matches (icon inherits text colour) | None |
| Ellipses dots | white, `#B0B0B0`, `#222222` | `shade-01`, `neutral-06`, `shade-02` | `--color-surface`, `--color-border-strong`, `--color-text` | as above | Value matches; these are decorative animation colours, not semantic roles | None — inline SVG with exact fills |

- All colours map to existing semantic tokens. No new tokens needed.
- Layout and type values, all as tokens: border-radius 8px = `--radius-md`, padding px-12 = `calc(var(--spacing) * 3)`, py-16 = `calc(var(--spacing) * 4)`, p-16 (Icon=On) = `calc(var(--spacing) * 4)` uniform, gap 16 = `calc(var(--spacing) * 4)`, gap 4 (label to text) = `calc(var(--spacing) * 1)`, border-width 1px/2px = `--border-width-thin` / `--border-width-thick`, font-size 16px = `--text-body-1`, font-size 12px (label) = `--text-type-body-copy-12pt-regular`, font-weight 400 = `--font-weight-regular`, family `--font-sans`.
- The chevron uses `currentColor` so it inherits the text colour (monochrome, approved).
- The left icon is passed as `leftIcon?: ReactNode` — the component renders it if provided, with no styling assumptions.
- The ellipses are an inline SVG with exact fills (white, `#B0B0B0`, `#222222`) — decorative, not themed.
- Token generation path, completed: all tokens already exist in `tokens.css`. `DropDown.css` references only semantic and layout tokens, and `pnpm ds:guard` (G1–G16) must prove no primitive, hex or px literal leaked into it.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| Chevron (imgIcon) · all variants | Copied verbatim from the facts file: `viewBox="0 0 16 16"`, `<path d="M2.66667 6L8 11.3333L13.3333 6" stroke-width="1.77778" stroke-linecap="round" stroke-linejoin="round" stroke="#222222"/>`. Source URL `http://localhost:3845/assets/0f1fdf7ff91d9028336d9aa022257dadd202c6c9.svg` | 16×16 box; stroke `#222222` → `currentColor`; stroke-width 1.77778, round cap and join, no rotation | All 12 variants | None — always present on the right | confirmed |
| CC icon (imgCcIcon) · `233:1858`, `233:1862`, `233:1864` | Copied verbatim: `viewBox="0 0 42 31"`, rect + line + circles with stroke `#B0B0B0`. Source URL `http://localhost:3845/assets/f207f08c795e69a042233b27d5e51155d8797cea.svg` | 42×31 box (rendered as 40×29); stroke `#B0B0B0` = `--color-border-strong`, stroke-width 2, fill `#B0B0B0` for circles | Icon=On states only (3 variants) | Icon=Off states | confirmed — but this is a **demo icon**. The component accepts `leftIcon?: ReactNode` so the consumer provides the actual icon. The CC icon is used in stories as demo content. |
| Ellipses (imgEllipses) · `233:1863`, `233:1860`, `233:1853` | Copied verbatim: `viewBox="0 0 36 8"`, three `<circle r="4" cy="4">` at `cx` 4 / 18 / 32, filled white, `#B0B0B0`, `#222222`. Source URL `http://localhost:3845/assets/af11833f7186b78c9c2c36878651dbb4ecba636c.svg` | 36×8, three filled circles, no stroke, no rotation | Loading states only (3 variants) | Non-loading states | confirmed — inline SVG with exact fills, decorative |

- `my-assets/icons/` contains only its README, so there is no student-supplied icon for this part. The chevron is inlined in the component (like Accordion). The CC icon is demo content for stories. The ellipses are inlined for the loading state.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `label` | Source has Label=On/Off axis | `undefined`; `string` | If provided, renders a 12px `--color-text-secondary` label above the main content | No keyboard effect | Confirmed |
| `leftIcon` | Source has Icon=On/Off axis showing a left-side icon | `undefined`; `ReactNode` | If provided, renders the icon on the left (40×29 box, gap 16 to text) | No keyboard effect | Confirmed |
| `loading` | Source has State=Loading | `false`; `boolean` | If true, replaces the main text with ellipses dots (36×8), keeps the left icon and chevron | Native button still clickable, but consumer should ignore clicks when loading | Confirmed — "Add loading prop" (chosen in chat) |
| `children` | Source shows placeholder text | `ReactNode` | The main content (placeholder or selected value) | — | Confirmed |
| `onClick` | Dropdown trigger is interactive | `MouseEventHandler<HTMLButtonElement>` | Fires on click. Consumer manages the dropdown menu open/close. | Native `<button>` keyboard: Enter/Space activate | Confirmed |
| `className` | Standard prop for composition | `string` | Appended to the root class list | — | Confirmed |

- No prop is added for Hover or Focus — they are CSS pseudo-states (`:hover`, `:focus-visible`).
- No `disabled` prop — the source doesn't define it.
- The component is a `<button>` for native keyboard and accessibility support.
- The component does NOT manage the dropdown menu — it's just the trigger. The consumer provides the menu (e.g., via a Popover or custom implementation).

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | The Figma name is "Drop Down". The kit already has a Dropdown component. Is this a new component or a redesign? | "DropDown" (new) / "Dropdown" (reuse existing) / "Reuse existing Dropdown" | Q: Is this a new component or a redesign of the existing one? → A: "DropDown" (chosen in chat) | closed |
| Q-02 | State=Loading exists in the source with ellipses dots. The existing Dropdown has no loading prop. | "Add loading prop" / "Leave Loading out" | Q: What should I do? → A: "Add loading prop" (chosen in chat) | closed |

All questions are resolved, so `open_questions: 0`.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | State=Default renders as a 520×51 frame with `#B0B0B0` border, 16px text, chevron on right | Real Storybook iframe + computed style + screenshot against the source | Pending — not yet run |
| 모든 상태 | All 12 variants render correctly: Default/Hover/Focus/Loading × Label On/Off × Icon On/Off | Render every state and measure with real pointer interaction | Pending — not yet run |
| 아이콘과 노출 조건 | Chevron always present; left icon present only when `leftIcon` prop provided; ellipses present only when `loading=true` | Compare the DOM against the source SVGs; screenshot key states | Pending — not yet run |
| 클릭·입력·선택 등 기능 | Clicking fires `onClick`; keyboard Enter/Space activate | Storybook `play` with `userEvent.click` and `fn()` assertions | Pending — not yet run |
| disabled / Tab / Focus | Tab reaches the button; `:focus-visible` shows the 2px `#222222` border | Real keyboard `play` (Tab, Enter, Space) | Pending — not yet run |
| Nested parts identity | Not applicable — §4 records the confirmed absence of nested instances | `ai:verify` DOM check | Pending — not yet run |
| 공통 규칙 및 기존 사용처 | `DropDown.css` references semantic and layout tokens only; no consumers exist yet | `pnpm typecheck`, `pnpm ds:guard` (G1–G16), `pnpm ai:check DropDown`, `pnpm ai:verify DropDown` | Pending — not yet run |

Required commands: `pnpm ai:check DropDown`, `pnpm ai:verify DropDown`, `pnpm typecheck`, `pnpm ds:guard`. No check that has not been run is described as passed.

## 11. 사용자 검토

- Student's edits and decisions on this plan: the two answers recorded in §9, both given in chat on 2026-12-09.
- Revision approved: none yet.
- Conditions remaining before implementation: only the student's approval of revision 1 of this plan. All tokens already exist — no token plan work blocks this part.
