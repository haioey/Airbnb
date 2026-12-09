---
kind: tokens
revision: 4
status: review-required
source_url: https://www.figma.com/design/IQHZXtZVyTnT2kGpsUsgGm/Chung-Uen-Shan_testing-Airbnb-UI-Kit--Community-?node-id=238-2153&m=dev
palette_hash: pending
content_hash: pending
open_questions: 0
---
# 학생 색 역할 제안

색·글자 계획에는 부품 계획용 `source_kind`·`source_ref`를 추가하지 않는다. 머리말은 이 템플릿의 항목만 쓴다.

글자는 기본값을 유지한다. 가져온 두 text style은 `--text-type-body-copy-12pt-regular`·`--text-type-body-copy-18pt-semibold` 토큰만 만들었고, 기존 글자 역할(`--text-body-1` 등)은 그대로다. 글자를 바꾸고 싶을 때만 `docs/templates/typography-plan.md`로 별도 글자 계획을 쓴다.

학생 Figma 파일/노드·조회 시점: Airbnb UI Kit (Community) — Chung Uen Shan · file `iKD8IHMEacPNp96WJn1nHx` · node `245:3518` · 2026-11-26 12:49 UTC에 `pnpm ds:figma`로 Figma Desktop MCP에서 가져옴(첫 가져오기라 샘플 색은 사라지고 Figma 색 20개가 primitive가 됨). Gradient 01·02·03은 Figma가 값을 보내지 않아 토큰이 없다(나중에 부품 디자인에서 처리).

역할 선택의 근거와 학생이 결정할 질문: 이 Figma는 semantic 계층을 선언하지 않았다(20개 색 전부 primitive). 그래서 아래 표의 16개 역할은 전부 AI 제안이며, 근거는 Figma 색 이름(Shade / Neutral / Primary / Accent / Error / Link / Discounts)과 Airbnb 키트의 쓰임새다. 질문 1개(이 표를 그대로 쓸지, 개별 역할을 바꿀지)는 대화창에서 답을 받았고 아래 학생 검토에 기록했다. 남은 질문은 없다.

<!-- token-mappings:start -->
| 역할 | 학생 primitive | 가져온 Figma 노드 번호 (예: 0:1) | 원시 값 | 근거 |
|---|---|---|---|---|
| bg | neutral-01 | 245:3518 | #F7F7F7 | 화면 바탕. Neutral 램프의 가장 밝은 단계. Airbnb 화면은 이 밝은 회색 위에 흰 카드를 올리므로 `surface`가 구분된다. AI 제안. |
| surface | shade-01 | 245:3518 | #FFFFFF | 카드 표면. 가져온 색 중 유일한 순수한 흰색("Shade 01"). 키트의 카드·타일·입력창이 흰색이다. |
| surface-raised | shade-01 | 245:3518 | #FFFFFF | 떠 있는 표면(메뉴·모달·팝오버). 흰색보다 밝은 색이 팔레트에 없어 `surface`와 같은 흰색을 쓰고, 구분은 기존 `--shadow-md`·`--shadow-lg` 그림자 토큰으로 한다. AI 제안. |
| border | neutral-03 | 245:3518 | #DDDDDD | 기본 테두리·구분선. Neutral 램프 중간 단계로, 키트가 카드와 입력창 테두리에 쓰는 회색. |
| border-strong | neutral-06 | 245:3518 | #B0B0B0 | 진한 테두리. 더 어두운 Neutral 단계로, 포커스 상태나 강조해야 하는 입력창 가장자리를 `border`보다 강하게 보이게 한다. |
| text | shade-02 | 245:3518 | #222222 | 기본 글자. 가져온 색 중 가장 어둡고 Airbnb 본문 글자색이 #222222다. |
| text-secondary | neutral-07 | 245:3518 | #717171 | 보조 글자. Neutral 램프의 어두운 회색. 흰색 위 4.9:1, 화면 바탕(#F7F7F7) 위 4.6:1로 AA를 통과한다. |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | 못 쓰는 글자. `border-strong`보다 한 단계 밝아 비활성으로 읽힌다. 비활성 글자는 대비 검사 면제. |
| primary | primary-02 | 245:3518 | #FF385C | 주 색(주요 동작). Figma가 "Primary"로 선언한 계열의 밝은 단계이자 Airbnb 브랜드 핑크. |
| primary-hover | primary-01 | 245:3518 | #F6475F | 주 색 · 마우스 올림. Primary 계열의 다른 선언 단계로 primary-02보다 조금 어둡고 채도가 낮다. |
| primary-active | accent-02 | 245:3518 | #D03660 | 주 색 · 누름. 같은 분홍-빨강 색족에서 가장 어두운 색("Accent 02"). 팔레트에 세 번째 Primary 단계가 없다. AI 제안. |
| on-primary | shade-01 | 245:3518 | #FFFFFF | 주 색 위의 글자. Airbnb 디자인이 브랜드 버튼에 흰 글자를 쓴다. primary·primary-hover 위에서 3.5:1이라 대비 검사가 경고한다(가져온 색은 자동으로 보정하지 않는다). |
| danger | error-02 | 245:3518 | #C13515 | 위험·오류. Figma가 "Error"로 선언한 계열의 진한 단계. Error 01 #FEF8F6은 옅은 오류 배경 primitive로 남는다. |
| success | discounts | 245:3518 | #008A05 | 성공·긍정 표시. 팔레트의 유일한 초록이며 Figma 이름이 "Discounts"(할인·긍정 금액)다. |
| warning | accent-02 | 245:3518 | #D03660 | 주의. 공백: 가져온 색에 주황·호박색이 없다. 오류 빨강이 아닌 가장 어두운 따뜻한 색이라 danger와 구분된다. 진짜 호박색이 필요하면 Figma에 Warning 변수를 추가하고 다시 가져온다. AI 제안. |
| info | link | 245:3518 | #004CC4 | 정보. 팔레트의 유일한 파랑이며 Figma 이름이 "Link"(정보·이동 의미)다. |
| border-subtle | neutral-04 | 238:2153 | #D3D3D3 | Hairline rule / focus inner border. Declared as "Neutral 04" on imported node 238:2153, where State=Focus (238:2180/238:2183) draws a 2px #D3D3D3 border on the button; the same value is stroked by the Accordion divider (node 208:3237, imgLine18). `border` is Neutral 03 #DDDDDD — a different value, already owned by card and input borders, so it cannot be reused without changing the value. AI proposal. |
| focus-ring | shade-02 | 238:2153 | #222222 | Focus ring. Declared as "Shade 02" on imported node 238:2153, where State=Focus wraps the button in a 4px #222222 band (wrapper p-4, radius 12). `text` carries the same value but its role is foreground text, not a ring painted behind a part, so the role does not match. AI proposal. |
| surface-disabled | neutral-03 | 238:2153 | #DDDDDD | Unavailable surface. Declared as "Neutral 03" on imported node 238:2153, where State=Disabled (238:2186/238:2158) fills the button with #DDDDDD and drops the gradient fill; State=Loading uses the same fill. `border` carries the same value but its role is a border, not a fill. AI proposal. |
| surface-viewed | neutral-02 | 234:2560 | #EBEBEB | Viewed surface. MapChip node 234:2560 State=Viewed (234:2556) fills the chip with #EBEBEB and adds a #B0B0B0 border. `border` is Neutral 03 #DDDDDD — a different value, already owned by card and input borders. AI proposal. |
| surface-hover-overlay | shade-02-5 | 238:2256 | #222222 | Hover overlay for transparent buttons. Tertiary button node 238:2256 uses rgba(34,34,34,0.05) for Hover/Pressed/Focus backgrounds. The primitive "shade-02-5" provides the base colour #222222, which is applied at 5% opacity in the CSS. AI proposal. |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 14.85:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.56:1 | pass |
| text-secondary | surface | 4.88:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 1.66:1 | disabled (exempt) |
| text-disabled | surface | 1.78:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.78:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.51:1 | warning |
| on-primary | primary-active | 4.80:1 | pass |
| danger | bg | 5.18:1 | pass |
| danger | surface | 5.54:1 | pass |
| warning | bg | 4.48:1 | warning |
| warning | surface | 4.80:1 | pass |
| success | bg | 4.23:1 | warning |
| success | surface | 4.53:1 | pass |
| info | bg | 6.92:1 | pass |
| info | surface | 7.42:1 | pass |
<!-- token-contrast:end -->

## 학생 검토

- 질문에 대한 학생 결정과 선택 이유: 학생이 2026-11-26 대화창에서 추천 표 16개 역할 전부를 그대로 쓰기로 선택했다. `warning`은 팔레트에 호박색·주황색이 없어 accent-02로 두는 제안이었고, `on-primary` 흰색은 primary·primary-hover 위에서 3.5:1 대비 경고가 난다는 안내를 함께 봤다. 가져온 색 값은 바꾸지 않는다.
- Q: Use these roles (recommended table above), or change some roles? → A: "Use these roles (Recommended)" — 16개 역할 전부 표대로 (AI proposal, chosen in chat)

### Revision 2 (2026-12-09)

- Why this revision: two parts read from the student's Figma file `IQHZXtZVyTnT2kGpsUsgGm` use three values that no approved role covers — Accordion `208:3237` divider `#D3D3D3`, and Button `238:2153` State=Focus border `#D3D3D3` / ring `#222222` / State=Disabled fill `#DDDDDD`. Component CSS may not use raw hex or a nearest-value guess, so the roles are added here. The 16 roles approved at revision 1 are unchanged, and no imported colour value is changed.
- Not part of this revision: `pnpm ds:figma` on node `238:2153` reported "Your approved roles stay — nothing to approve. Do not change docs/plans/tokens.md" for the colour roles it imported; the three rows above are new roles this plan adds on top of that import, not a re-import. The same run added two text styles (Body Copy/16pt Semibold, Body Copy/13pt Semibold) and six `--gradient-primary-buttons-*` tokens; those are generated, not edited here.
- Q: Do you accept the three proposed colour roles in the table above? → A: "Use these roles" — border-subtle → neutral-04 #D3D3D3, focus-ring → shade-02 #222222, surface-disabled → neutral-03 #DDDDDD (AI proposal, chosen in chat)
- `source_url` moved in this revision, from the revision-1 import node `245:3518` in file `iKD8IHMEacPNp96WJn1nHx` to `238:2153` in file `IQHZXtZVyTnT2kGpsUsgGm`. Reason: `pnpm ds:apply-token-plan --prepare` rejected the old link because the currently imported Figma file is `IQHZXtZVyTnT2kGpsUsgGm` (the 2026-12-09 run kept both files and reported this one as the import). This is a metadata correction, not a change of design evidence: all three new values are declared on node `238:2153` as "Neutral 04", "Shade 02" and "Neutral 03". The 16 roles approved at revision 1 keep their original `245:3518` node references and their values, and no imported colour value is changed.
- Remaining questions: none. `open_questions: 0`.

### Revision 3 (2026-12-09)

- Why this revision: MapChip node `234:2560` State=Viewed uses `#EBEBEB` (Neutral 02) as its background, which had no semantic role. Component CSS may not use raw hex or a nearest-value guess, so the role is added here. The 19 roles approved at revision 2 are unchanged, and no imported colour value is changed.
- Q: How should the Viewed state's #EBEBEB background be handled? → A: "New role surface-viewed" — surface-viewed → neutral-02 #EBEBEB (AI proposal, chosen in chat)
- Remaining questions: none. `open_questions: 0`.

### Revision 4 (2026-12-10)

- Why this revision: Button tertiary node `238:2256` Hover/Pressed/Focus states use `rgba(34,34,34,0.05)` as the background overlay, which is Shade 02 at 5% opacity. This translucent overlay had no semantic role. Component CSS may not use raw rgba values, so the role is added here. The 20 roles approved at revision 3 are unchanged, and no imported colour value is changed.
- Q: How should the hover overlay be handled? → A: "Create new token" — surface-hover-overlay → shade-02 rgba(34,34,34,0.05) (AI proposal, chosen in chat)
- Remaining questions: none. `open_questions: 0`.
