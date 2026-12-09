# Secondary Buttons (`238:2188`) — Component Plan

## 1. Variants & Props
- **Size**: `Full Width` (`l`, `h: 47px`) | `Small` (`s`, `h: 48px`)
- **State**: `Default` | `Hover` | `Pressed` | `Focus` | `Loading` | `Disabled`
- **Icon**: `Off` | `On` (`Full Width` leading `18×18px` lock/icon slot, `gap: 8px`)

## 2. Layout, Padding, Radius & Typography
- **Full Width**: `py: 14px`, `radius: 8px` (`--radius-md`), `16px SF Pro Semibold (590)`, `line-height: normal`
- **Small**: `px: 24px`, `py: 16px`, `radius: 8px` (`--radius-md`), `13px SF Pro Semibold (590)`, `line-height: normal`
- **Focus**: `border: 2px solid` (`--border-width-thick`)
- **Loading**: 3-dot SVG (`36×8px`) centered

## 3. Color & Token Mapping (No Hardcoded Hex)
- **Default**: bg `Shade/Shade 01` (`#FFFFFF` → `--color-surface`), border `Neutral/Neutral 03` (`#DCD9D2` → `--color-border`, `1px`), text/icon `Shade/Shade 02` (`#1C1C1C` → `--color-text`)
- **Hover**: bg `Neutral/Neutral 01` (`#F4F4F2` → `--color-bg`), border `Shade/Shade 02` (`--color-focus-ring`, `1px`), text/icon `--color-text`
- **Pressed**: bg `Neutral/Neutral 02` (`#EAE8E3` → `--color-surface-viewed`), border `--color-focus-ring` (`1px`), text/icon `--color-text`
- **Focus**: bg `--color-surface`, border `--color-focus-ring` (`2px`), text/icon `--color-text`
- **Loading**: bg `--color-bg`, border `--color-border`, dots `--color-text`
- **Disabled**: bg `--color-bg`, border `--color-border`, text/icon `Neutral/Neutral 05` (`#A8A49C` → `--color-text-disabled`)

## 4. Target Files
- `src/components/Button/Button.css`, `Button.tsx`, `Button.stories.tsx` (align `.ds-button--secondary`)
