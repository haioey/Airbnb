# My website plan

## 1. What pages are you building?

- Home
  - Address: /
  - Tab title: Airbnb Stays
  - For: browsing stays, reservations, and destinations

## 2. Do you have a Figma link for each page?

- Home: https://www.figma.com/design/IQHZXtZVyTnT2kGpsUsgGm/Chung-Uen-Shan_testing-Airbnb-UI-Kit--Community-?node-id=389-2752

## 3. What sections does each page have?

**Home**

1. Header & Hero: white logo (`Airbnb-logo-White.png`), "Become a Host", globe icon, menu/profile pill; hero background (`hero-beach-villa.png`), title "Start Your Trip with Airbnb", expanded stays search bar ("Where" / "Search destinations", "Check-in" / "Add dates", "Check-out" / "Add dates", "Who" / "Add guests", search icon button)
2. Service tabs: 5 tabs with line icons — "All" (`Type=All.svg`), "Homes" (`Type=Homes.svg`), "Hotels" (`Type=Hotels.svg`), "Experience" (`Type=Experiences.svg`), "Services" (`Type=Services.svg`)
3. Your Reservations: title "Your Reservations", Primary Button "View all", 4 reservation cards ("CANCELED", "Your reservation", "Tiny house, tiny farm", "Reservation code: XWPQXVP29D")
4. Stay in Seoul: title "Stay in Seoul", 4 filter chips ("Hotels", "Motel", "Guesthouse", "Resort"), Primary Button "Discover", 6 stay cards (place, subtitle, rating, price, heart, "Oct 23–28" tag, dots)
5. Footer: "Inspiration for future getaways" tabs ("Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments"), destination grid + "Show more", 3-column links ("Support", "Hosting", "Airbnb"), "© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices"

**Things the pages show**

- Your reservation · Tiny house, tiny farm · CANCELED · Reservation code: XWPQXVP29D · picture res-1.png
- Your reservation · Tiny house, tiny farm · CANCELED · Reservation code: XWPQXVP29D · picture res-2.png
- Your reservation · Tiny house, tiny farm · CANCELED · Reservation code: XWPQXVP29D · picture res-3.png
- Your reservation · Tiny house, tiny farm · CANCELED · Reservation code: XWPQXVP29D · picture res-4.png
- Groveland, California · Yosemite National Park · Oct 23–28 · $289 night · rating 4.91 · picture stay-1.png
- Groveland, California · Yosemite National Park · Oct 23–28 · $289 night · rating 4.91 · picture stay-2.png
- Groveland, California · Yosemite National Park · Oct 23–28 · $289 night · rating 4.91 · picture stay-3.png
- Groveland, California · Yosemite National Park · Oct 23–28 · $289 night · rating 4.91 · picture stay-4.png
- Groveland, California · Yosemite National Park · Oct 23–28 · $289 night · rating 4.91 · picture stay-5.png
- Groveland, California · Yosemite National Park · Oct 23–28 · $289 night · rating 4.91 · picture stay-6.png

## 4. What does each section do?

**Home**

- Header, logo: goes to /
- Service tabs, tab item: switches the active service tab
- Stay in Seoul, filter chip: switches the selected filter chip
- Stay in Seoul, stay card: goes to /listing
- Stay in Seoul, heart icon: toggles saved visual state
- Footer, getaway tab: switches the active getaway tab
- Hero search bar, "View all" button, "Discover" button, "Become a Host", "Show more": nothing, just shows it

## 5. Do you have design rules?

- Left and right page margin: 80px on a computer, 24px on a phone
- Space between sections: 40px
- Space between cards (gap): 20px
- Widest content: 1280px
- Cards in one row: 4 for Your Reservations, 3 for Stay in Seoul on a computer
- Other rules: follow the Figma colors (`#F4F4F2` background, `#1C1C1C` primary, `#FFFFFF` cards) and typography from the kit's tokens.
