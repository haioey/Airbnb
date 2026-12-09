# Links (`238:2309`) — Component Plan

## 1. Variants & Props
- **Type**: `Subtle Link` (`subtle`) | `Legal Link` (`legal`)
- **Size**: `Small` (`sm`: `12px`) | `Medium` (`md`: `14px`)
- **State**: `Default` | `Focus`
- **Icon**: `Off` | `On` (trailing `16×16px` arrow right on `Medium` `Subtle Link`)

## 2. Layout, Padding, Radius & Typography
- **Subtle Small**: `12px SF Pro Semibold (590)`, underlined
- **Subtle Medium**: `14px SF Pro Semibold (590)`, no underline, `gap: 4px` when `Icon=On`
- **Legal Small**: `12px SF Pro Semibold (590)`, underlined
- **Focus**: `outline: 1px solid currentColor`, `outline-offset: 2px`, `radius: 4px` (Subtle) / `2px` (Legal)

## 3. Color & Token Mapping (No Hardcoded Hex)
- **Subtle Link**: `Shade/Shade 02` (`#1C1C1C` → `--color-text`)
- **Legal Link**: `Semantic/Link` (`#2B5468` → `--color-info`)
- **Disabled**: `--color-text-disabled` (`#A8A49C`)

## 4. Target Files
- `src/components/Link/Link.css`
