import { useState } from "react";
import { Button } from "@/components/Button";
import { Card, CardStarIcon } from "@/components/Card";
import { Link } from "@/components/Link";
import { Navigation } from "@/components/Navigation";
import logoDark from "../../my-assets/images/airbnb-logo-dark.png";
import detailMain from "../../my-assets/images/detail-main.png";
import detailSub1 from "../../my-assets/images/detail-sub-1.png";
import detailSub2 from "../../my-assets/images/detail-sub-2.png";
import detailSub3 from "../../my-assets/images/detail-sub-3.png";
import detailSub4 from "../../my-assets/images/detail-sub-4.png";
import bedroom1 from "../../my-assets/images/Bedroom-1.png";
import stay1 from "../../my-assets/images/stay-1.png";
import iconTrophy from "../../my-assets/icons/Trophy · line icon.svg";
import iconMapPin from "../../my-assets/icons/Map pin · line icon.svg";
import iconCookingPot from "../../my-assets/icons/Cooking pot · line icon.svg";
import iconSparkles from "../../my-assets/icons/Sparkles · line icon.svg";
import iconHost from "../../my-assets/icons/Host · line icon.svg";
import iconSummary from "../../my-assets/icons/Button - Learn more about summaries.svg";
import "./Home.css";
import "./ListingDetail.css";

const FEATURES = [
  { icon: iconTrophy, title: "Top 10% of homes", desc: "This home is highly ranked based on ratings, reviews and reliability." },
  { icon: iconMapPin, title: "Near Anmok Beach", desc: "Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing." },
  { icon: iconCookingPot, title: "Roomy home with a full kitchen", desc: "A roomy private home with a full kitchen gives your group space to cook and settle in." },
  { icon: iconSparkles, title: "Guests praise the cleanliness", desc: "Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home." },
  { icon: iconHost, title: "Hosted by 준구", desc: "Superhost · 6 years hosting" },
];

export default function ListingDetail() {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [checkIn, setCheckIn] = useState("2025-02-06");
  const [checkOut, setCheckOut] = useState("2025-02-11");

  const nights = Math.max(
    1,
    Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)) || 1,
  );
  const subtotal = 500 * nights;
  const discount = 300;
  const cleaning = 200;
  const total = subtotal - discount + cleaning;

  return (
    <div className="detail-page">
      <Navigation
        variant="main"
        brand={
          <a href="/" onClick={(e) => { e.preventDefault(); window.location.assign("/"); }}>
            <img src={logoDark} alt="airbnb" style={{ height: 32, width: "auto", objectFit: "contain", display: "block" }} />
          </a>
        }
      />

      <main className="detail-container">
        {/* 5-Photo Collage Gallery */}
        <section className="detail-gallery" aria-label="Listing photos" style={{ cursor: "pointer" }} onClick={() => setGalleryOpen(true)}>
          <img src={detailMain} alt="Kalani's guesthouse main interior" className="detail-gallery__main" />
          <div className="detail-gallery__grid">
            <img src={detailSub1} alt="Living room" className="detail-gallery__sub" />
            <img src={detailSub2} alt="Dining corner" className="detail-gallery__sub" />
            <img src={detailSub3} alt="Kitchenette" className="detail-gallery__sub" />
            <img src={detailSub4} alt="Lounge area" className="detail-gallery__sub" />
          </div>
          <Button
            variant="secondary"
            size="s"
            className="detail-gallery__all-btn"
            onClick={(e) => {
              e.stopPropagation();
              setGalleryOpen(true);
            }}
          >
            Show all photos
          </Button>
        </section>

        {/* 2-Column Content + Reservation Card */}
        <div className="detail-layout">
          <div>
            <div className="detail-title-row">
              <h1 className="detail-serif detail-title">Kalani’s guesthouse TAHAA</h1>
              <div className="detail-title-actions">
                <button type="button" className="detail-action-link">Share</button>
                <button type="button" className="detail-action-link">Save</button>
              </div>
            </div>
            <p className="detail-subtitle">Entire home in Gangneung-si, South Korea</p>
            <p className="detail-specs">4 guests · 2 bedrooms · 2 beds · 2 bathrooms</p>

            {/* Guest favourite box */}
            <div className="detail-fav-box">
              <span className="detail-fav-box__badge">
                Guest
                <br />
                favourite
              </span>
              <p className="detail-fav-box__desc">
                One of the most loved homes on Airbnb, according to guests
              </p>
              <div className="detail-fav-box__stat">
                <span className="detail-fav-box__num">4.98</span>
                <span className="detail-fav-box__sub">★★★★★</span>
              </div>
              <div className="detail-fav-box__stat">
                <span className="detail-fav-box__num">487</span>
                <span className="detail-fav-box__sub">Reviews</span>
              </div>
            </div>

            {/* Line Icon Feature List */}
            <div className="detail-features">
              {FEATURES.map((f) => (
                <div key={f.title} className="detail-feature">
                  <img src={f.icon} alt="" className="detail-feature__icon" />
                  <div>
                    <p className="detail-feature__title">{f.title}</p>
                    <p className="detail-feature__desc">{f.desc}</p>
                  </div>
                </div>
              ))}
              <div className="detail-feature" style={{ alignItems: "center" }}>
                <img src={iconSummary} alt="" className="detail-feature__icon" style={{ marginTop: 0 }} />
                <Link variant="subtle" size="sm" href="#summaries">
                  Learn more about summaries
                </Link>
              </div>
            </div>

            {/* Translation & Description */}
            <div className="detail-translate">
              <span>Some info has been automatically translated.</span>
              <Link variant="subtle" size="md" href="#original" style={{ textDecoration: "underline" }}>
                Show original
              </Link>
            </div>

            <p className="detail-desc">
              Instagram | @stay_2572
              <br />
              This is &apos;stay 2572&apos;, located on the way to Anmok Coffee Street.
              <br />
              We will try to provide a complete &apos;rest&apos; for our guests.
              <br />
              <br />
              Stay 2572 provides a 40-pyeong space used by the host as a private house. (This is for 4 people)
            </p>

            <Button variant="secondary" size="s" className="detail-show-more">
              Show more
            </Button>

            {/* Where you'll sleep */}
            <section className="detail-sleep">
              <h2 className="detail-serif detail-sleep__heading">Where you&apos;ll sleep</h2>
              <div className="detail-sleep__grid">
                <Card className="detail-sleep-card">
                  <img src={bedroom1} alt="Bedroom 1" className="detail-sleep-card__img" />
                  <strong style={{ fontSize: 15 }}>Bedroom 1</strong>
                  <span style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>1 queen bed</span>
                </Card>
                <Card className="detail-sleep-card">
                  <img src={stay1} alt="Bedroom 2" className="detail-sleep-card__img" />
                  <strong style={{ fontSize: 15 }}>Bedroom 2</strong>
                  <span style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>1 queen bed</span>
                </Card>
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Reservation Card */}
          <aside className="detail-reserve-col">
            <Card variant="elevated" className="ds-card--reservation">
              <div className="ds-card__res-header">
                <div className="ds-card__res-price">
                  <span className="ds-card__res-strike">$500</span>
                  <span className="ds-card__res-amount">$440</span>
                  <span>night</span>
                </div>
                <span className="ds-card__rating"><CardStarIcon /> 4.99 · 337 reviews</span>
              </div>

              <div className="ds-card__picker">
                <div className="ds-card__picker-grid">
                  <label className="ds-card__picker-cell" style={{ cursor: "pointer" }}>
                    <span className="ds-card__picker-label">CHECK-IN</span>
                    <input
                      type="date"
                      className="detail-date-input"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                    />
                  </label>
                  <label className="ds-card__picker-cell" style={{ cursor: "pointer" }}>
                    <span className="ds-card__picker-label">CHECKOUT</span>
                    <input
                      type="date"
                      className="detail-date-input"
                      value={checkOut}
                      min={checkIn}
                      onChange={(e) => setCheckOut(e.target.value)}
                    />
                  </label>
                </div>
                <div className="ds-card__picker-cell">
                  <span className="ds-card__picker-label">GUESTS</span>
                  <span className="ds-card__picker-value">1 guest</span>
                </div>
              </div>

              <Button
                variant="primary"
                size="l"
                className="detail-reserve-btn"
                onClick={() => window.location.assign("/booking")}
              >
                Reserve
              </Button>
              <p className="ds-card__note">You won’t be charged yet</p>

              <div className="ds-card__fee-list">
                <div className="ds-card__fee-row">
                  <span className="ds-card__fee-label">$500 x {nights} {nights === 1 ? "night" : "nights"}</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="ds-card__fee-row">
                  <span className="ds-card__fee-label">Long stay discount</span>
                  <span className="ds-card__fee-discount">-${discount}</span>
                </div>
                <div className="ds-card__fee-row">
                  <span className="ds-card__fee-label">Cleaning fee</span>
                  <span>${cleaning}</span>
                </div>
                <div className="ds-card__fee-row">
                  <span className="ds-card__fee-label">Service fee</span>
                  <span>$0</span>
                </div>
              </div>
              <hr className="ds-card__divider" />
              <div className="ds-card__total-row">
                <span>Total before taxes</span>
                <span>${total.toLocaleString()}</span>
              </div>
            </Card>
            <Link variant="subtle" size="sm" href="#report">
              Report this listing
            </Link>
          </aside>
        </div>
      </main>

      <footer className="home-footer-band">
        <div className="home-container">
          <div className="home-footer__bottom" style={{ paddingTop: 0 }}>
            <span>© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices</span>
            <div className="home-footer__meta">
              <span>English (US)</span>
              <span>₩ KRW</span>
            </div>
          </div>
        </div>
      </footer>
      {galleryOpen && (
        <div className="detail-modal-backdrop" role="dialog" aria-modal="true" aria-label="Photo gallery" onClick={() => setGalleryOpen(false)}>
          <div className="detail-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong style={{ fontSize: 18 }}>All Photos (5)</strong>
              <Button variant="tertiary" size="s" onClick={() => setGalleryOpen(false)}>Close</Button>
            </div>
            <div className="detail-modal__photos">
              {[detailMain, detailSub1, detailSub2, detailSub3, detailSub4].map((src, i) => (
                <img key={i} src={src} alt={`Listing photo ${i + 1}`} style={{ width: "100%", borderRadius: 12, objectFit: "cover", maxHeight: 360 }} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
