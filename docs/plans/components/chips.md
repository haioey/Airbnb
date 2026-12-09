# Chips (`234:2568`) — Component Plan

## 1. Variants & Props
- **State**: `Default` | `Hover` | `Pressed` | `Select` (`selected?: boolean`) | `Focus`

## 2. Layout, Padding, Radius & Typography
- **Size**: `h: 40px`, `px: 20px`, `py: 10px`, `radius: 50px` (`--radius-full`)
- **Pressed**: subtle scale (`transform: scale(0.9)`)
- **Typography**: `14px SF Pro Regular (400)`, `line-height: normal`

## 3. Color & Token Mapping (No Hardcoded Hex)
- **Default**: bg `--color-surface` (`#FFFFFF`), border `1px solid var(--color-border)` (`#DCD9D2`), text `--color-text` (`#1C1C1C`)
- **Hover / Pressed**: bg `--color-surface`, border `1px solid var(--color-focus-ring)` (`#1C1C1C`), text `--color-text`
- **Select**: bg `--color-primary` (`#1C1C1C`), border `1px solid var(--color-primary)`, text `--color-on-primary` (`#FFFFFF`)
- **Focus**: `outline: 1px solid var(--color-focus-ring)`, `outline-offset: 2px`

## 4. Target Files
- `src/components/Chips/Chips.tsx`, `Chips.css`, `Chips.stories.tsx`, `index.ts`
