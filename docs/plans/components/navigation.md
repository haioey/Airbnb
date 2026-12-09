# Navigation (`235:2441`) — Component Plan

## 1. Variants & Props
- **Type**: `Main Navigation` (`main`) | `Stays Navigation` (`stays`) | `Expanded Stays Navigation` (`expanded`)

## 2. Layout, Padding, Radius & Typography
- **Main / Stays**: `h: 81px`, `px: 80px`, `border-bottom: 1px solid var(--color-border)`, 3-slot flex (`logo` / `center` / `actions`)
- **Expanded (Hero Search Bar)**: `h: 76px`, `max-w: 1280px`, `radius: 25px`, `px: 24px`, 4-segment bar (`Where` / `Check-in` / `Check-out` / `Who`) + trailing search `IconButton`
- **Typography**: `14px` / `12px SF Pro`, `--color-text` & `--color-text-secondary`

## 3. Color & Token Mapping (No Hardcoded Hex)
- **Main / Stays**: bg `--color-surface` (`#FFFFFF`), border `--color-border` (`#DCD9D2`), text `--color-text` (`#1C1C1C`)
- **Expanded**: bg `--color-overlay` / `--color-primary`, text `--color-on-primary` (`#FFFFFF`), search CTA `<IconButton variant="primary">`

## 4. Target Files
- `src/components/Navigation/Navigation.tsx`, `Navigation.css`, `Navigation.stories.tsx`, `index.ts`
