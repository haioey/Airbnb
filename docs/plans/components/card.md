# Card (`238:2378`) — Component Plan

## 1. Variants & Props
- **Card type**: `Default Card` (`default`) | `Reservation Card` (`elevated`) | `Sleep Card` / `Discount Card` / `Reservation Confirmation Card` (`outlined`)
- **Padding**: `sm` (`16px`) | `md` (`20px`) | `lg` (`24px`, Reservation Card)

## 2. Layout, Padding, Radius & Shadow
- **Base / Default**: `padding: 16px`, `gap: 8px`, `radius: 12px` (`--radius-lg`), `border: 1px solid var(--color-border)`
- **Elevated (Reservation Card)**: `padding: 24px`, `gap: 16px`, `radius: 12px`, `box-shadow: var(--shadow-lg)`

## 3. Color & Token Mapping (No Hardcoded Hex)
- **Surface**: `--color-surface-raised` (`#FFFFFF`)
- **Border**: `--color-border` (`#DCD9D2`)
- **Text**: `--color-text` (`#1C1C1C`), secondary `--color-text-secondary` (`#66635C`)
- **CTA inside Reservation Card**: reuses `<Button variant="primary" size="l">`

## 4. Target Files
- `src/components/Card/Card.tsx`, `Card.css`
