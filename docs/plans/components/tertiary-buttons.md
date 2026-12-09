# Tertiary Buttons (`238:2256`) — Component Plan

## 1. Variants & Props
- **Size**: `Full Width` (`l`, `h: 47px`) | `Small` (`s`, `h: 48px`)
- **State**: `Default` | `Hover` | `Pressed` | `Focus` | `Loading` | `Disabled`
- **Icon**: `Off` | `On` (`Full Width` leading `24×24px` icon slot)

## 2. Layout, Padding, Radius & Typography
- **Full Width**: `py: 14px`, `radius: 8px` (`--radius-md`), `16px SF Pro Semibold (590)`, `line-height: normal`
- **Small**: `px: 24px`, `py: 16px`, `radius: 8px` (`--radius-md`), `13px SF Pro Semibold (590)`, `line-height: normal`
- **Focus**: `border: 2px solid` (`--border-width-thick`)

## 3. Color & Token Mapping (No Hardcoded Hex)
- **Default**: bg `Neutral/Neutral 02` (`#EAE8E3` → `--color-surface-viewed`), border `transparent`, text `--color-text` (`#1C1C1C`)
- **Hover**: bg `Neutral/Neutral 03` (`#DCD9D2` → `--color-border`)
- **Pressed**: bg `Neutral/Neutral 04` (`#C8C4BC` → `--color-border-subtle`)
- **Focus**: bg `--color-surface-viewed`, border `--color-focus-ring` (`#1C1C1C`, `2px`)
- **Loading**: bg `--color-surface-viewed`, dots `--color-text`
- **Disabled**: bg `Neutral/Neutral 01` (`#F4F4F2` → `--color-bg`), text `--color-text-disabled` (`#A8A49C`)

## 4. Target Files
- `src/components/Button/Button.css` (align `.ds-button--tertiary`)
