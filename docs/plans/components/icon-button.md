# Icon button (`393:9507`) — Component Plan

## 1. Variants & Props
- **Type**: `Primary` (`primary`) | `Secondary` (`secondary`)
- **Size**: `L` (`lg`: `40×40px`) | `S` (`sm`: `28×28px`)
- **State**: `Default` | `Hover` | `Pressed` | `Focus` | `Disabled`

## 2. Layout, Padding, Radius & Shape
- **Radius**: `9999px` (`--radius-full`, circular)
- **Sizes**: `lg` = `40×40px` (icon `20×20px`), `sm` = `28×28px` (icon `16×16px`)

## 3. Color & Token Mapping (No Hardcoded Hex)
- **Primary**: bg `--color-primary` (`#1C1C1C`), icon `--color-on-primary` (`#FFFFFF`), Hover `--color-primary-active` (`#3D3B37`), Disabled `--color-bg` (`#F4F4F2`)
- **Secondary**: `lg` bg `--color-surface-viewed` (`#EAE8E3`), `sm` bg `transparent`, icon `--color-text` (`#1C1C1C`), Hover `--color-border` (`#DCD9D2`), Disabled `--color-bg`
- **Focus**: `outline: 2px solid var(--color-focus-ring)` (`#1C1C1C`), `outline-offset: 2px`

## 4. Target Files
- `src/components/IconButton/IconButton.css`
