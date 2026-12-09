# Radio Button (`213:1944`) — Component Plan

## 1. Variants & Props
- **Status**: `Unchecked` (`false`) | `Checked` (`true`)
- **State**: `Default` | `Hover` | `Focus`

## 2. Layout, Size & Radius
- **Size**: `24×24px` (`--spacing * 6`), `radius: 9999px` (`--radius-full`)
- **Focus**: `outline: 2px solid var(--color-focus-ring)`, `outline-offset: 2px`

## 3. Color & Token Mapping (No Hardcoded Hex)
- **Unchecked Default**: bg `--color-surface` (`#FFFFFF`), border `1px solid var(--color-border)` (`#DCD9D2`)
- **Unchecked Hover**: bg `--color-surface`, border `1px solid var(--color-focus-ring)` (`#1C1C1C`)
- **Checked**: bg `--color-primary` (`#1C1C1C`), border `1px solid var(--color-primary)`, inner dot `--color-on-primary` (`#FFFFFF`)

## 4. Target Files
- `src/components/RadioButton/RadioButton.css`
