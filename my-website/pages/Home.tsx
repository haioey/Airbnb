import { useState } from "react";
import { Button } from "@/components/Button";
import { Card, CardStarIcon } from "@/components/Card";
import { Chips } from "@/components/Chips";
import { Link } from "@/components/Link";
import heroBeachVilla from "../../my-assets/images/hero-beach-villa.png";
import logoWhite from "../../my-assets/images/Airbnb-logo-White.png";
import res1 from "../../my-assets/images/res-1.png";
import res2 from "../../my-assets/images/res-2.png";
import res3 from "../../my-assets/images/res-3.png";
import res4 from "../../my-assets/images/res-4.png";
import stay1 from "../../my-assets/images/stay-1.png";
import stay2 from "../../my-assets/images/stay-2.png";
import stay3 from "../../my-assets/images/stay-3.png";
import stay4 from "../../my-assets/images/stay-4.png";
import stay5 from "../../my-assets/images/stay-5.png";
import stay6 from "../../my-assets/images/stay-6.png";
import iconAll from "../../my-assets/icons/Type=All.svg";
import iconHomes from "../../my-assets/icons/Type=Homes.svg";
import iconHotels from "../../my-assets/icons/Type=Hotels.svg";
import iconExperiences from "../../my-assets/icons/Type=Experiences.svg";
import iconServices from "../../my-assets/icons/Type=Services.svg";
import "./Home.css";

const SERVICES = [
  { id: "all", label: "All", icon: iconAll },
  { id: "homes", label: "Homes", icon: iconHomes },
  { id: "hotels", label: "Hotels", icon: iconHotels },
  { id: "experiences", label: "Experience", icon: iconExperiences },
  { id: "services", label: "Services", icon: iconServices },
];

const RESERVATIONS = [
  { id: 1, img: res1, status: "CANCELED", title: "Tiny house, tiny farm", code: "Reservation code: XWPQXVP29D" },
  { id: 2, img: res2, status: "CANCELED", title: "Tiny house, tiny farm", code: "Reservation code: XWPQXVP29D" },
  { id: 3, img: res3, status: "CANCELED", title: "Tiny house, tiny farm", code: "Reservation code: XWPQXVP29D" },
  { id: 4, img: res4, status: "CANCELED", title: "Tiny house, tiny farm", code: "Reservation code: XWPQXVP29D" },
];

const FILTER_OPTIONS = ["Hotels", "Motel", "Guesthouse", "Resort"];

const SEOUL_STAYS = [
  { id: 1, img: stay1, location: "Groveland, California", sub: "Yosemite National Park", rating: "4.91", price: "$289", dates: "Oct 23–28" },
  { id: 2, img: stay2, location: "Groveland, California", sub: "Yosemite National Park", rating: "4.91", price: "$289", dates: "Oct 23–28" },
  { id: 3, img: stay3, location: "Groveland, California", sub: "Yosemite National Park", rating: "4.91", price: "$289", dates: "Oct 23–28" },
  { id: 4, img: stay4, location: "Groveland, California", sub: "Yosemite National Park", rating: "4.91", price: "$289", dates: "Oct 23–28" },
  { id: 5, img: stay5, location: "Groveland, California", sub: "Yosemite National Park", rating: "4.91", price: "$289", dates: "Oct 23–28" },
  { id: 6, img: stay6, location: "Groveland, California", sub: "Yosemite National Park", rating: "4.91", price: "$289", dates: "Oct 23–28" },
];

const GETAWAY_TABS = [
  "Popular",
  "Arts & culture",
  "Beach",
  "Mountains",
  "Outdoors",
  "Things to do",
  "Travel tips & inspiration",
  "Airbnb-friendly apartments",
];

const GETAWAYS = [
  ["Washington", "Apartment rentals"],
  ["West Palm Beach", "Cottage rentals"],
  ["Savannah", "Villa rentals"],
  ["Manhattan", "Vacation rentals"],
  ["Kansas City", "Apartment rentals"],
  ["Destin", "House rentals"],
  ["Amsterdam", "Cabin rentals"],
  ["St. Petersburg", "Vacation rentals"],
  ["Las Vegas", "House rentals"],
  ["Cartagena", "Villa rentals"],
  ["Milan", "Condo rentals"],
  ["Pocono Mountains", "Monthly Rentals"],
  ["Sacramento", "Apartment rentals"],
  ["Jersey City", "House rentals"],
  ["Broken Bow", "Cottage rentals"],
  ["Osaka", "House rentals"],
  ["Sarasota", "House rentals"],
];

const FOOTER_COLS = [
  {
    title: "Support",
    links: ["Help Center", "Get help with a safety issue", "AirCover", "Travel insurance", "Anti-discrimination", "Disability support", "Cancellation options", "Report neighborhood concern"],
  },
  {
    title: "Hosting",
    links: ["Airbnb your home", "Airbnb your hotel", "Airbnb your experience", "Airbnb your service", "AirCover for Hosts", "Earnings Protection", "Hosting resources", "Community Center", "Hosting responsibly", "Airbnb-friendly apartments", "Join a free hosting class", "Find a co-host", "Refer a host"],
  },
  {
    title: "Airbnb",
    links: ["2026 Summer Release", "Newsroom", "Careers", "Investors", "Gift cards", "Airbnb.org emergency stays"],
  },
];

const FLEX_OPTIONS = ["Exact dates", "± 1 day", "± 2 days", "± 3 days", "± 7 days"];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function formatShortDate(iso: string) {
  if (!iso) return "";
  const [, m = 1, d = 1] = iso.split("-").map(Number);
  return `${(MONTH_NAMES[m - 1] ?? "Jan").slice(0, 3)} ${d}`;
}

function toIso(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function buildMonthCells(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = Array(firstDay).fill(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  return cells;
}

export default function Home() {
  const [activeService, setActiveService] = useState("all");
  const [activeFilter, setActiveFilter] = useState("Hotels");
  const [activeGetawayTab, setActiveGetawayTab] = useState("Popular");
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [where, setWhere] = useState("");
  const [checkIn, setCheckIn] = useState("2026-01-19");
  const [checkOut, setCheckOut] = useState("2026-01-27");
  const [calOpen, setCalOpen] = useState(false);
  const [calMode, setCalMode] = useState<"dates" | "flexible">("dates");
  const [flexOption, setFlexOption] = useState("Exact dates");
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(0);
  const [guests, setGuests] = useState(1);
  const [whoOpen, setWhoOpen] = useState(false);

  const handleDayClick = (iso: string) => {
    if (!checkIn || (checkIn && checkOut) || iso <= checkIn) {
      setCheckIn(iso);
      setCheckOut("");
    } else {
      setCheckOut(iso);
    }
  };

  const shiftMonth = (delta: number) => {
    const d = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
  };

  const rightDate = new Date(viewYear, viewMonth + 1, 1);
  const months = [
    { year: viewYear, month: viewMonth },
    { year: rightDate.getFullYear(), month: rightDate.getMonth() },
  ];

  const toggleSave = (id: number) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="home-page">
      {/* 1. Hero & Transparent Top Navigation */}
      <section className="home-hero">
        <img src={heroBeachVilla} alt="Beachfront villa" className="home-hero__bg" />
        <div className="home-hero__scrim" />

        <header className="home-hero__nav">
          <a href="/" onClick={(e) => { e.preventDefault(); window.location.assign("/"); }}>
            <img src={logoWhite} alt="airbnb" className="home-hero__logo" />
          </a>
          <div className="home-hero__actions">
            <button type="button" className="home-hero__host">Become a Host</button>
            <button type="button" className="home-hero__globe" aria-label="Language">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <circle cx="8" cy="8" r="6.5" />
                <ellipse cx="8" cy="8" rx="3" ry="6.5" />
                <path d="M1.5 8h13" />
              </svg>
            </button>
            <button type="button" className="home-hero__profile" aria-label="Account menu">
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="M1 1h12M1 5h12M1 9h12" />
              </svg>
              <span className="home-hero__avatar">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <circle cx="8" cy="5.5" r="2.5" />
                  <path d="M3 13.5c0-2.5 2.2-4 5-4s5 1.5 5 4" />
                </svg>
                <span className="home-hero__dot" aria-hidden="true" />
              </span>
            </button>
          </div>
        </header>

        <div className="home-hero__content">
          <h1 className="home-hero__title">Start Your Trip with Airbnb</h1>
          <div className="home-hero__search" role="search" aria-label="Search stays">
            <label className="home-hero__seg">
              <span className="home-hero__seg-label">Where</span>
              <input
                type="text"
                className="home-hero__input"
                placeholder="Search destinations"
                value={where}
                onChange={(e) => setWhere(e.target.value)}
              />
            </label>
            <button
              type="button"
              className="home-hero__seg"
              onClick={() => {
                setCalOpen((v) => !v);
                setWhoOpen(false);
              }}
            >
              <span className="home-hero__seg-label">Check-in</span>
              <span className="home-hero__seg-placeholder">
                {checkIn ? formatShortDate(checkIn) : "Add dates"}
              </span>
            </button>
            <button
              type="button"
              className="home-hero__seg"
              onClick={() => {
                setCalOpen((v) => !v);
                setWhoOpen(false);
              }}
            >
              <span className="home-hero__seg-label">Check-out</span>
              <span className="home-hero__seg-placeholder">
                {checkOut ? formatShortDate(checkOut) : "Add dates"}
              </span>
            </button>
            <button
              type="button"
              className="home-hero__seg"
              onClick={() => {
                setWhoOpen((v) => !v);
                setCalOpen(false);
              }}
            >
              <span className="home-hero__seg-label">Who</span>
              <span className="home-hero__seg-placeholder">
                {guests > 0 ? `${guests} ${guests === 1 ? "guest" : "guests"}` : "Add guests"}
              </span>
            </button>
            <button
              type="button"
              className="home-hero__search-btn"
              aria-label="Search"
              onClick={() => {
                setCalOpen(false);
                setWhoOpen(false);
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="7" cy="7" r="4.75" />
                <path d="M10.5 10.5L14 14" />
              </svg>
            </button>

            {calOpen && (
              <div className="home-calendar-popover" role="dialog" aria-label="Select dates">
                <div className="home-cal__top">
                  <div className="home-cal__mode-switch">
                    <button
                      type="button"
                      className={`home-cal__mode-btn ${calMode === "dates" ? "home-cal__mode-btn--active" : ""}`}
                      onClick={() => setCalMode("dates")}
                    >
                      Choose dates
                    </button>
                    <button
                      type="button"
                      className={`home-cal__mode-btn ${calMode === "flexible" ? "home-cal__mode-btn--active" : ""}`}
                      onClick={() => setCalMode("flexible")}
                    >
                      I&apos;m flexible
                    </button>
                  </div>
                </div>

                <div className="home-cal__months">
                  {months.map(({ year, month }, idx) => (
                    <div key={`${year}-${month}`}>
                      <div className="home-cal__month-head">
                        {idx === 0 ? (
                          <button type="button" className="home-cal__nav-btn" aria-label="Previous month" onClick={() => shiftMonth(-1)}>
                            ‹
                          </button>
                        ) : (
                          <span style={{ width: 30 }} />
                        )}
                        <h4 className="home-cal__month-title">
                          {MONTH_NAMES[month]} {year}
                        </h4>
                        {idx === 1 ? (
                          <button type="button" className="home-cal__nav-btn" aria-label="Next month" onClick={() => shiftMonth(1)}>
                            ›
                          </button>
                        ) : (
                          <span style={{ width: 30 }} />
                        )}
                      </div>

                      <div className="home-cal__weekdays">
                        {WEEKDAYS.map((w) => (
                          <span key={w} className="home-cal__weekday">{w}</span>
                        ))}
                      </div>

                      <div className="home-cal__days">
                        {buildMonthCells(year, month).map((day, cellIdx) => {
                          if (!day) return <div key={`empty-${cellIdx}`} className="home-cal__day-cell" />;
                          const iso = toIso(year, month, day);
                          const isStart = iso === checkIn;
                          const isEnd = iso === checkOut;
                          const inRange = Boolean(checkIn && checkOut && iso > checkIn && iso < checkOut);
                          const cellClasses = [
                            "home-cal__day-cell",
                            inRange && "home-cal__day-cell--in-range",
                            isStart && checkOut && "home-cal__day-cell--start",
                            isEnd && checkIn && "home-cal__day-cell--end",
                          ]
                            .filter(Boolean)
                            .join(" ");
                          return (
                            <div key={iso} className={cellClasses}>
                              <button
                                type="button"
                                className={`home-cal__day-btn ${isStart || isEnd ? "home-cal__day-btn--selected" : ""}`}
                                onClick={() => handleDayClick(iso)}
                              >
                                {day}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="home-cal__flex-row">
                  {FLEX_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`home-cal__flex-pill ${flexOption === opt ? "home-cal__flex-pill--active" : ""}`}
                      onClick={() => setFlexOption(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {whoOpen && (
              <div className="home-hero__who-popover">
                <span style={{ fontSize: 14, fontWeight: 600 }}>Guests</span>
                <button type="button" className="home-hero__stepper-btn" onClick={() => setGuests((g) => Math.max(1, g - 1))}>−</button>
                <span style={{ minWidth: 18, textAlign: "center", fontWeight: 600 }}>{guests}</span>
                <button type="button" className="home-hero__stepper-btn" onClick={() => setGuests((g) => Math.min(12, g + 1))}>+</button>
              </div>
            )}
          </div>
        </div>
      </section>

      <main className="home-container">
        {/* 2. Service Category Bar */}
        <section className="home-services" aria-label="Categories">
          <div className="home-services__bar">
            {SERVICES.map((svc) => (
              <button
                key={svc.id}
                type="button"
                className={`home-services__tab ${activeService === svc.id ? "home-services__tab--active" : ""}`}
                onClick={() => setActiveService(svc.id)}
              >
                <img src={svc.icon} alt="" className="home-services__icon" />
                <span>{svc.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* 3. Your Reservations */}
        <section className="home-reservations">
          <div className="home-reservations__left">
            <h2 className="home-serif home-reservations__title">
              Your
              <br />
              Reservations
            </h2>
            <Button variant="primary" size="s" className="home-pill-cta">
              View all
            </Button>
          </div>
          <div className="home-reservations__grid">
            {RESERVATIONS.map((item) => (
              <Card key={item.id} className="home-res-card">
                <div className="home-res-card__media">
                  <img src={item.img} alt={item.title} className="home-res-card__img" />
                  <span className="home-res-card__badge">{item.status}</span>
                </div>
                <div className="home-res-card__body">
                  <span className="home-res-card__kicker">Your reservation</span>
                  <span className="home-res-card__name">{item.title}</span>
                  <span className="home-res-card__code">{item.code}</span>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* 4. Stay in Seoul */}
        <section className="home-seoul">
          <h2 className="home-serif home-seoul__title">Stay in Seoul</h2>
          <div className="home-seoul__filters">
            {FILTER_OPTIONS.map((opt) => (
              <Chips
                key={opt}
                selected={activeFilter === opt}
                className="home-filter-chip"
                onClick={() => setActiveFilter(opt)}
              >
                {opt}
              </Chips>
            ))}
            <Button variant="primary" size="s" className="home-pill-cta">
              Discover
            </Button>
          </div>

          <div className="home-seoul__grid">
            {SEOUL_STAYS.map((stay) => (
              <Card
                key={stay.id}
                className="home-stay-card"
                role="link"
                tabIndex={0}
                onClick={() => window.location.assign("/listing")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    window.location.assign("/listing");
                  }
                }}
              >
                <div className="home-stay-card__top">
                  <div>
                    <p className="home-stay-card__place">{stay.location}</p>
                    <p className="home-stay-card__sub">{stay.sub}</p>
                  </div>
                  <div className="home-stay-card__right">
                    <span className="home-stay-card__rating">
                      <CardStarIcon />
                      {stay.rating}
                    </span>
                    <span className="home-stay-card__price">
                      <strong>{stay.price}</strong> night
                    </span>
                  </div>
                </div>
                <div className="home-stay-card__media">
                  <img src={stay.img} alt={stay.location} className="home-stay-card__img" />
                  <button
                    type="button"
                    className="home-stay-card__heart"
                    aria-label="Save listing"
                    aria-pressed={savedIds.includes(stay.id)}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSave(stay.id);
                    }}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill={savedIds.includes(stay.id) ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M12 20.5s-7.5-4.7-9.6-9.2C1.1 8.4 2.7 5 6.2 4.6c2-.2 3.8.8 4.8 2.3 1-1.5 2.8-2.5 4.8-2.3 3.5.4 5.1 3.8 3.8 6.7-2.1 4.5-9.6 9.2-9.6 9.2z" />
                    </svg>
                  </button>
                  <span className="home-stay-card__date">{stay.dates}</span>
                  <div className="home-stay-card__dots" aria-hidden="true">
                    <span className="home-stay-card__dot home-stay-card__dot--active" />
                    <span className="home-stay-card__dot" />
                    <span className="home-stay-card__dot" />
                    <span className="home-stay-card__dot" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* 5. Getaways & 3-Column Footer */}
      <footer className="home-footer-band">
        <div className="home-container">
          <h3 className="home-getaways__heading">Inspiration for future getaways</h3>
          <div className="home-getaways__tabs" role="tablist">
            {GETAWAY_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeGetawayTab === tab}
                className={`home-getaways__tab ${activeGetawayTab === tab ? "home-getaways__tab--active" : ""}`}
                onClick={() => setActiveGetawayTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="home-getaways__grid">
            {GETAWAYS.map(([city, type]) => (
              <div key={city} className="home-getaways__item">
                <span className="home-getaways__city">{city}</span>
                <span className="home-getaways__type">{type}</span>
              </div>
            ))}
            <div className="home-getaways__item">
              <Link variant="subtle" size="md" icon href="#show-more">
                Show more
              </Link>
            </div>
          </div>

          <div className="home-footer__cols">
            {FOOTER_COLS.map((col) => (
              <div key={col.title}>
                <h4 className="home-footer__col-title">{col.title}</h4>
                <ul className="home-footer__list">
                  {col.links.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="home-footer__bottom">
            <span>© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices</span>
            <div className="home-footer__meta">
              <span>English (US)</span>
              <span>₩ KRW</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
