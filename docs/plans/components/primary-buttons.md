# Primary Buttons (`238:2153`) — Component Plan

## 1. Variants & Props
- **Size**: `Full Width` (`l` / `w-full` or `520px`, `h: 47px`) | `Small` (`s`, `h: 48px`)
- **State**: `Default` | `Hover` | `Pressed` | `Focus` | `Loading` | `Disabled`
- **Icon**: `Off`

## 2. Layout, Padding, Radius & Typography
- **Full Width**: `py: 14px`, `radius: 8px` (`--radius-md`), font `SF Pro Semibold (590)`, `16px` (`--text-type-body-copy-16pt-semibold`), `line-height: normal`
- **Small**: `px: 24px`, `py: 16px`, `radius: 8px` (`--radius-md`), font `SF Pro Semibold (590)`, `13px` (`--text-type-body-copy-13pt-semibold`), `line-height: normal`
- **Focus**: outer wrapper `padding: 4px`, `radius: 12px` (`--radius-lg`); inner button `border: 2px solid` (`--border-width-thick`)
- **Loading**: 3-dot SVG (`36x8px`) centered (`h: 16px` Small / `19px` Full Width)

## 3. Color & Token Mapping (Update `tokens.css` + `Button.css`, No Hardcoded Hex)
- **Default**: bg `Shade/Shade 02` (`#1C1C1C` → `--color-primary` / `--color-shade-02`), text `Shade/Shade 01` (`#FFFFFF` → `--color-on-primary`), remove old `--gradient-primary-buttons-*`
- **Hover**: bg `Primary/Primary 01` (`#2C2A27` → `--color-primary-hover`), text `--color-on-primary`
- **Pressed**: bg `Neutral/Neutral 08` (`#3D3B37` → `--color-primary-active`), text `--color-on-primary`
- **Focus**: bg `--color-primary`, border `Neutral/Neutral 04` (`#C8C4BC` → `--color-border-subtle`, `2px`), text `--color-on-primary`
- **Loading / Disabled**: bg `Neutral/Neutral 03` (`#DCD9D2` → `--color-surface-disabled`), text/dots `--color-on-primary`
- **Note**: `Home` (`View all`, `Discover`) & `Detail` (`Reserve`) pill radii (`24px`/`26px`) & `Booking` (`Next`, `10px`) will be handled via page-level props/overrides later without altering component base tokens.

## 4. Target Files
- `src/tokens/tokens.css` (update `Colors` primitives & semantic aliases to match Figma)
- `src/components/Button/Button.tsx`, `Button.css`, `Button.stories.tsx` (align `.ds-button--primary` & add `loading` state support)
