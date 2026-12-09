# My website plan

## 1. What pages are you building?

- Booking
  - Address: /booking
  - Tab title: Confirm and pay · Airbnb Stays
  - For: reviewing trip details and choosing when to pay

## 2. Do you have a Figma link for each page?

- Booking: https://www.figma.com/design/IQHZXtZVyTnT2kGpsUsgGm/Chung-Uen-Shan_testing-Airbnb-UI-Kit--Community-?node-id=812-1056

## 3. What sections does each page have?

**Booking**

1. Header: dark logo (`airbnb-logo-dark.png`), "Become a Host", globe icon, menu/profile pill
2. Page title: back icon button + "Confirm and pay"
3. Left column (3 step cards):
   - "1. Choose when to pay": 3 Radio Buttons ("Pay £340.91 now", "Pay £0 now" + "More info", "Pay in 3 payments with Klarna" + "More info") and Primary Button "Next"
   - "2. Add a payment method"
   - "3. Review your reservation"
4. Right column (summary card & banner):
   - Summary Card: "STAY 2572" (`booking-stay-thumb.png`, "4.98 (487) · Guest favourite"), "Free cancellation" + "Full policy" link, "Dates" ("22–24 Jan 2027") + Tertiary Button "Change", "Guests" ("1 adult") + Tertiary Button "Change", "Price details" ("2 nights x £170.46", "£340.91"), "Total GBP £340.91" + "Price breakdown" link
   - Banner: "Rare find! This place is usually booked"
5. Footer: "Inspiration for future getaways", 3-column links ("Support", "Hosting", "Airbnb"), "© 2026 Airbnb, Inc."

**Things the pages show**

- STAY 2572 · 22–24 Jan 2027 · 1 adult · £340.91 total · rating 4.98 · picture booking-stay-thumb.png

## 4. What does each section do?

**Booking**

- Header, logo: goes to /
- Page title, back icon button: goes to /listing
- Step 1, Radio Buttons: selects one payment option
- Step 1 "Next" button, Summary Card "Change" buttons, "More info", "Full policy", "Price breakdown": nothing, just shows it

## 5. Do you have design rules?

- Left and right page margin: 80px on a computer, 24px on a phone
- Space between sections: 32px
- Space between cards (gap): 16px
- Widest content: 1120px
- Cards in one row: 1 stacked column on the left, 1 summary card on the right
- Other rules: follow the Figma colors (`#F4F4F2` background, `#1C1C1C` primary, `#EAE8E3` tertiary, `#FFFFFF` cards) and typography from the kit's tokens.
