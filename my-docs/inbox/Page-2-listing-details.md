# My website plan

## 1. What pages are you building?

- Listing details
  - Address: /listing
  - Tab title: Kalani’s guesthouse TAHAA · Airbnb Stays
  - For: showing one stay with photos, highlights, sleeping areas, and a reservation card

## 2. Do you have a Figma link for each page?

- Listing details: https://www.figma.com/design/IQHZXtZVyTnT2kGpsUsgGm/Chung-Uen-Shan_testing-Airbnb-UI-Kit--Community-?node-id=812-393

## 3. What sections does each page have?

**Listing details**

1. Header: Main Navigation with dark logo (`airbnb-logo-dark.png`), search pill ("Anywhere", "Any week", "Add guests"), "Become a Host", globe icon, menu/profile pill
2. Photo collage gallery: 5 photos (`detail-main.png`, `detail-sub-1.png`–`detail-sub-4.png`) and "Show all photos" button
3. Listing details (left column) & Reservation Card (right column):
   - Left: title "Kalani’s guesthouse TAHAA", "Share" and "Save" actions, "Entire home in Gangneung-si, South Korea", "4 guests · 2 bedrooms · 2 beds · 2 bathrooms", "Guest favourite" box ("4.98", "487 Reviews"), 5 feature rows with line icons (`Trophy · line icon.svg`, `Map pin · line icon.svg`, `Cooking pot · line icon.svg`, `Sparkles · line icon.svg`, `Host · line icon.svg`) + "Learn more about summaries" (`Button - Learn more about summaries.svg`), translation banner ("Some info has been automatically translated." + "Show original"), description text + Secondary Button "Show more", "Where you'll sleep" with 2 bedroom cards (`Bedroom-1.png`, `stay-1.png`)
   - Right: Reservation Card ("$500" strikethrough "$440 night", "4.99 · 337 reviews", "CHECK-IN 2/6/2025", "CHECKOUT 2/11/2025", "GUESTS 1 guest", Primary Button "Reserve", "You won’t be charged yet", "$500 x 5 nights $2,500", "Long stay discount -$300", "Cleaning fee $200", "Service fee $0", "Total before taxes $2,400") + "Report this listing" link
4. Footer: "Inspiration for future getaways", 3-column links ("Support", "Hosting", "Airbnb"), "© 2026 Airbnb, Inc."

**Things the pages show**

- Kalani’s guesthouse TAHAA · Gangneung-si, South Korea · $440 night · rating 4.98 · pictures detail-main.png, detail-sub-1.png, detail-sub-2.png, detail-sub-3.png, detail-sub-4.png, Bedroom-1.png

## 4. What does each section do?

**Listing details**

- Header, logo: goes to /
- Reservation Card, "Reserve" button: goes to /booking
- Gallery, "Show all photos", "Share", "Save", "Show original", "Show more", "Report this listing": nothing, just shows it

## 5. Do you have design rules?

- Left and right page margin: 80px on a computer, 24px on a phone
- Space between sections: 32px
- Space between cards (gap): 16px
- Widest content: 1280px
- Cards in one row: 2 for Where you'll sleep on a computer
- Other rules: follow the Figma colors (`#F4F4F2` background, `#1C1C1C` primary, `#FFFFFF` cards) and typography from the kit's tokens.
