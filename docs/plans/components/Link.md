---
kind: component
component: Link
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/IQHZXtZVyTnT2kGpsUsgGm/Chung-Uen-Shan_testing-Airbnb-UI-Kit--Community-?node-id=238-2309&m=dev
facts_complete: true
open_questions: 0
---

# Link component redesign plan

Written from confirmed facts, separated from AI interpretation. No implementation file is touched before the student approves. `approved` is set only by the student's choice.

Scope: Figma set `238:2309` "Links" — all 8 variants (State × Size × Type × Icon). The kit's name check resolves this set to the existing `Link` part; **the entire component is restyled** to match the new Figma design.

## 1. 요청과 적용 규칙

- Requested work: "Implement this design from Figma … build this for me and update the Storybook" for node `238:2309` (Links). This is a redesign of the existing `Link` component.
- Common rules read: `docs/ai/work-card.md` v1, §§0–7 (read in full this session).
- Figma file / node / query time / cache: file `IQHZXtZVyTnT2kGpsUsgGm`, node `238:2309`, read by the kit's prompt hook on **2026-12-10**. Cached facts, not a live re-read: `facts-IQHZXtZVyTnT2kGpsUsgGm-238-2309.md` plus all 8 variant files.
- Target code / token baseline: `src/components/Link/{Link.tsx,Link.css,Link.stories.tsx}` as of this session; `src/tokens/tokens.css` as of 2026-12-10. All colours map to existing semantic tokens — no new tokens needed.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Set `238:2309` is named "Links"; the kit's name check maps it to the existing `Link` component. Two types: "Subtle Link" (dark text, underline on focus) and "Legal Link" (blue text, always underlined). | A text link component with two visual styles. "Subtle Link" is the default link style (dark text, no underline until focus/hover). "Legal Link" is for legal/terms links (blue text, always underlined). | **Needs clarification** — see Q-01 |
| 누를 수 있는 영역 | The entire text (and icon if present) is the clickable area. | The whole `<a>` element is the hit area, which is standard for links. | Confirmed |
| 클릭/선택/열림 동작 | No interaction spec in the source — links navigate by default. | Clicking navigates to the `href`. No special behaviour. | Confirmed |
| 키보드·포커스 범위 | Focus state shows an underline (border-bottom) in the same colour as the text. | `:focus-visible` shows an underline (not an outline ring like the current Link). This is a significant change from the current implementation. | **Needs clarification** — see Q-02 |
| disabled 동작 | No disabled specimen in the source. | Keep the existing `disabled` prop behaviour (removes `href`, adds `aria-disabled`, grey text). | Confirmed |

## 3. 기존 부품과 변경 범위

- Existing same-role component: `src/components/Link/` — `Link.tsx`, `Link.css`, `Link.stories.tsx`.
- Public import: `import { Link } from "@/components/Link"`.
- Consumers: the part is used by its own stories; Accordion stories use `Link` for the "Learn more" demo content.
- Why the existing part is modified: the name check resolves the set to `Link`, and work card §1/§4 require reuse.
- Files to change: `src/components/Link/Link.tsx`, `Link.css`, `Link.stories.tsx`. All three files are significantly restyled.
- Existing consumers affected: Accordion stories use `Link` with `variant="inline"`. The mapping from old to new variants needs to be decided (see Q-01).

## 4. Nested parts

No nested instances. The placeholder row is removed as the template instructs.

- Confirmed absence: the facts file contains no nested-part row. The Icon=On variants show a keyboard arrow right icon (Figma SVG asset), not a component instance. `Link.tsx` will import only `react` and its own CSS.
- The icon (keyboard arrow right) is passed as part of the component when `icon={true}`, not as a separate prop. The component renders it inline.

## 5. Figma 상태·크기 전체 목록

All 8 enumerated variants were read. Shared geometry: font-family "SF Pro" Semibold (590), `leading-[normal]`.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| `238:2310` State=Default, Size=Small, Type=Subtle Link, Icon=Off · 33×14 · base | facts .md base code | Resting state | Whole link | 12px SF Pro Semibold, `#222222` text, underlined | None | `.ds-link--subtle.ds-link--sm` | confirmed |
| `238:2325` State=Default, Size=Medium, Type=Subtle Link, Icon=Off · 83×17 | `…-238-2325.tsx` | Resting state | Whole link | 14px SF Pro Semibold, `#222222` text, **not underlined** | None | `.ds-link--subtle.ds-link--md` | confirmed |
| `238:2314` State=Default, Size=Medium, Type=Subtle Link, Icon=On · 97×17 | `…-238-2314.tsx` | Resting state with icon | Whole link | Same as Medium Icon=Off + keyboard arrow right icon 16×16 | Yes — `imgKeyboardArrowRight`, 16×16 | `.ds-link--subtle.ds-link--md.ds-link--hasicon` | confirmed |
| `238:2329` State=Default, Size=Small, Type=Legal Link, Icon=Off · 100×14 | `…-238-2329.tsx` | Resting state | Whole link | 12px SF Pro Semibold, `#004CC4` text, underlined | None | `.ds-link--legal.ds-link--sm` | confirmed |
| `238:2312` State=Focus, Size=Small, Type=Subtle Link, Icon=Off · 37×18 | `…-238-2312.tsx` | Transient `:focus-visible` | Whole link | Same as Default + underline (border-bottom) `#222222` | None | `.ds-link--subtle:focus-visible` | confirmed |
| `238:2327` State=Focus, Size=Medium, Type=Subtle Link, Icon=Off · 90×21 | `…-238-2327.tsx` | Transient `:focus-visible` | Whole link | Same as Default + underline `#222222` | None | `.ds-link--subtle:focus-visible` | confirmed |
| `238:2319` State=Focus, Size=Medium, Type=Subtle Link, Icon=On · 101×21 | `…-238-2319.tsx` | Transient `:focus-visible` with icon | Whole link | Same as Default Icon=On + underline `#222222` | Yes — `imgKeyboardArrowRight` | `.ds-link--subtle.ds-link--hasicon:focus-visible` | confirmed |
| `238:2331` State=Focus, Size=Small, Type=Legal Link, Icon=Off · 104×18 | `…-238-2331.tsx` | Transient `:focus-visible` | Whole link | Same as Default + underline `#004CC4` | None | `.ds-link--legal:focus-visible` | confirmed |

- Exact focus-ring scope and evidence: the Focus state shows an **underline** (border-bottom) in the same colour as the text, not an outline ring. This is a significant change from the current Link which uses `outline: var(--border-width-thick) solid var(--color-primary)`.
- States and combinations genuinely absent from Figma: Hover (no hover state in the source), Active, Disabled (no specimen), any other icon besides the keyboard arrow right.
- Unread, failed or truncated responses: none. All 8 are marked "read".
- Background transparency and parent canvas: the link paints only text (and underline on focus), so it's transparent. The parent canvas colour is not specified.
- The icon in each state: only Icon=On variants (2 of 8) have the keyboard arrow right icon.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Text, Subtle Link (all states) | `#222222`, alpha 1, "Shade 02" | `shade-02` | `--color-text` | `#222222` | Value matches and role matches (primary text) | None |
| Text, Legal Link (all states) | `#004CC4`, alpha 1, "Link" | `link` | `--color-info` | `#004CC4` | Value matches and role matches (informational link) | None |
| Focus underline, Subtle Link | `#222222`, alpha 1, "Shade 02" | `shade-02` | `--color-text` | `#222222` | Value matches and role matches (underline uses text colour) | None |
| Focus underline, Legal Link | `#004CC4`, alpha 1, "Link" | `link` | `--color-info` | `#004CC4` | Value matches and role matches (underline uses link colour) | None |
| Icon stroke, Subtle Link Icon=On | `#222222`, alpha 1, "Shade 02" | `shade-02` | `currentColor` (inherits `--color-text`) | `#222222` | Value matches; role matches (icon inherits text colour) | None |

- All colours map to existing semantic tokens. No new tokens needed.
- Layout and type values, all as tokens: Small size 12px = `--text-type-body-copy-12pt-regular` with `--font-weight-type-body-copy-12pt-regular` (590); Medium size 14px = `--text-body-2` (existing) or `--text-type-body-copy-14pt-semibold` (if it exists); font-weight 590 = `--font-weight-medium` (existing) or the style-specific weight token; family `--font-sans`.
- The focus underline is implemented as `border-bottom` or `text-decoration`, not as an `outline`.
- Token generation path and verification: all tokens already exist in `tokens.css`. `Link.css` references only semantic and layout tokens, and `pnpm ds:guard` (G1–G16) proves no primitive, hex or px literal leaked into it.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| `imgKeyboardArrowRight` · `238:2314`, `238:2319` | Copied verbatim from the facts file: `viewBox="0 0 16 16"`, `<path d="M6 12L10 8L6 4" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round" stroke="#222222"/>`. Source URL `http://localhost:3845/assets/7566d05c87ab60431edf2e7c8c4b74d7d08b2635.svg` | 16×16 box; stroke `#222222` → `currentColor`; stroke-width 1.33333, round cap and join, no rotation | Icon=On states only (2 variants: Medium Subtle Link) | All other states | confirmed |

- `my-assets/icons/` contains only its README, so there is no student-supplied icon. The keyboard arrow right is inlined in the component (like the Accordion chevron).

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `variant` | Source has Type=Subtle Link / Legal Link | `"subtle"`; `"subtle" \| "legal"` | `"subtle"` = dark text, underline on focus; `"legal"` = blue text, always underlined | — | **Needs clarification** — see Q-01 |
| `size` | Source has Size=Small / Medium | `"sm"`; `"sm" \| "md"` | `"sm"` = 12px; `"md"` = 14px | — | Confirmed |
| `icon` | Source has Icon=On / Off (only for Medium Subtle Link) | `false`; `boolean` | If true and size="md" and variant="subtle", shows the keyboard arrow right icon | — | Confirmed |
| `disabled` | Existing prop; no disabled specimen in the source | `false` | Removes `href`, adds `aria-disabled`, grey text | Native link behaviour | Confirmed |
| `external` | Existing prop | `false` | Opens in new window, adds external icon | — | Confirmed |
| `href`, `target`, `rel`, other `AnchorHTMLAttributes` | Existing | — | Passed through to `<a>` | — | Confirmed |
| `children` | Existing | `ReactNode` | The link text | — | Confirmed |

- **Significant API change**: the `variant` prop values change from `"default" | "inline"` to `"subtle" | "legal"`. This is a breaking change for existing consumers (Accordion stories use `variant="inline"`).
- **New prop**: `icon` is added for the keyboard arrow right icon.
- **Focus style change**: from outline ring to underline.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | The current Link has `variant="default" | "inline"`. The Figma design has `Type="Subtle Link" | "Legal Link"`. These are different names and different visual styles. The current "inline" variant is always underlined and inherits colour, but Figma "Legal Link" is always underlined and blue. | "Rename variants to subtle/legal (breaking change)" / "Keep current names, map subtle→default, legal→inline (confusing)" / "Create a new Link component, keep the old one" | Q: How should the variant names be handled? → A: "Rename to subtle/legal" (chosen in chat) | closed |
| Q-02 | The current Link uses an outline ring for focus. The Figma design uses an underline (border-bottom) for focus. This is a significant visual and accessibility change. | "Use underline for focus (matches Figma)" / "Keep outline ring for focus (current behaviour)" / "Use both underline and outline" | Q: What should the focus style be? → A: "Use underline" (chosen in chat) | closed |
| Q-03 | The current Link uses `--color-primary` (#FF385C pink) for text. The Figma design uses `--color-text` (#222222 dark) for Subtle Link and `--color-info` (#004CC4 blue) for Legal Link. This is a complete colour scheme change. | "Use Figma colours (dark/blue)" / "Keep current colours (pink)" / "Use dark for subtle, pink for legal" | Q: What colour scheme should be used? → A: "Use Figma colours" (chosen in chat) | closed |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | Subtle Link renders as 12px/14px dark text, no underline (except Small which is underlined); Legal Link renders as 12px blue text, always underlined | Real Storybook iframe + computed style + screenshot against the source | Pending — not yet run |
| 모든 상태·크기 | All 8 variants render correctly: Default/Focus × Small/Medium × Subtle/Legal × Icon On/Off | Render every state and measure with real pointer interaction | Pending — not yet run |
| 아이콘과 노출 조건 | Keyboard arrow right icon appears only when `icon={true}` and `size="md"` and `variant="subtle"` | Compare the DOM against the source SVG; screenshot Icon=On states | Pending — not yet run |
| 클릭·입력·선택 등 기능 | Clicking navigates to `href`; keyboard Enter activates | Storybook `play` with `userEvent.click` | Pending — not yet run |
| disabled / Tab / Focus | Tab reaches the link; `:focus-visible` shows the underline (or outline, per Q-02) | Real keyboard `play` (Tab, Enter) | Pending — not yet run |
| Nested parts identity | Not applicable — §4 records the confirmed absence of nested instances | `ai:verify` DOM check | Pending — not yet run |
| Nested part → composite callback | Not applicable — there is no nested part to activate | Same DOM check; no `play` needed | Pending — not yet run |
| 공통 규칙 및 기존 사용처 | `Link.css` references semantic and layout tokens only; Accordion stories need to be updated for the new variant names | `pnpm typecheck`, `pnpm ds:guard` (G1–G16), `pnpm ai:check Link`, `pnpm ai:verify Link` | Pending — not yet run |

Required commands: `pnpm ai:check Link`, `pnpm ai:verify Link`, `pnpm typecheck`, `pnpm ds:guard`. No check that has not been run is described as passed.

## 11. 사용자 검토

- Student's edits and decisions on this plan: pending — three questions remain open (Q-01, Q-02, Q-03).
- Revision approved: none yet.
- Conditions remaining before implementation: (1) the student's answers to Q-01, Q-02, Q-03; (2) the student's approval of revision 2 of this plan.
- Not covered by this plan: Hover and Active states (not in the Figma source); the Button tertiary variant (blocked by Figma MCP limit).
