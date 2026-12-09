import { useState } from "react";
import { Button } from "@/components/Button";
import { Card, CardStarIcon } from "@/components/Card";
import { IconButton } from "@/components/IconButton";
import { Link } from "@/components/Link";
import { RadioButton } from "@/components/RadioButton";
import { TextInput } from "@/components/TextInput";
import logoDark from "../../my-assets/images/airbnb-logo-dark.png";
import stayThumb from "../../my-assets/images/booking-stay-thumb.png";
import "./Home.css";
import "./BookingConfirmation.css";

export default function BookingConfirmation() {
  const [payOption, setPayOption] = useState("now");
  const [confirmed, setConfirmed] = useState(false);
  const [editingDates, setEditingDates] = useState(false);
  const [editingGuests, setEditingGuests] = useState(false);
  const [dates, setDates] = useState("22–24 Jan 2027");
  const [guests, setGuests] = useState("1 adult");

  return (
    <div className="booking-page">
      <header className="booking-nav">
        <a href="/" onClick={(e) => { e.preventDefault(); window.location.assign("/"); }}>
          <img src={logoDark} alt="airbnb" style={{ height: 32, width: "auto", objectFit: "contain", display: "block" }} />
        </a>
      </header>

      <main className="booking-container">
        <div className="booking-header">
          <IconButton
            variant="secondary"
            size="lg"
            label="Back to listing"
            onClick={() => window.location.assign("/listing")}
            icon={
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 12L6 8l4-4" />
              </svg>
            }
          />
          <h1 className="booking-title">Confirm and pay</h1>
        </div>

        <div className="booking-layout">
          {/* Left Column: 3 Pure White Step Cards */}
          <div className="booking-steps">
            <Card className="booking-step-card">
              <h2 className="booking-step-title">1. Choose when to pay</h2>
              <div className="booking-pay-options">
                <label className={`booking-pay-row ${payOption === "now" ? "booking-pay-row--selected" : ""}`}>
                  <div>
                    <p className="booking-pay-label">Pay £340.91 now</p>
                  </div>
                  <RadioButton
                    name="pay-when"
                    value="now"
                    checked={payOption === "now"}
                    onChange={() => setPayOption("now")}
                  />
                </label>

                <label className={`booking-pay-row ${payOption === "later" ? "booking-pay-row--selected" : ""}`}>
                  <div>
                    <p className="booking-pay-label">Pay £0 now</p>
                    <p className="booking-pay-sub">
                      £340.91 charged on 13 Jan 2027. No extra fees.{" "}
                      <Link variant="subtle" size="sm" href="#more-info-zero">More info</Link>
                    </p>
                  </div>
                  <RadioButton
                    name="pay-when"
                    value="later"
                    checked={payOption === "later"}
                    onChange={() => setPayOption("later")}
                  />
                </label>

                <label className={`booking-pay-row ${payOption === "klarna" ? "booking-pay-row--selected" : ""}`}>
                  <div>
                    <p className="booking-pay-label">Pay in 3 payments with Klarna</p>
                    <p className="booking-pay-sub">
                      3 payments of £113.63 each (0% APR). 18+, T&amp;C apply, Credit subject to status.{" "}
                      <Link variant="subtle" size="sm" href="#more-info-klarna">More info</Link>
                    </p>
                  </div>
                  <RadioButton
                    name="pay-when"
                    value="klarna"
                    checked={payOption === "klarna"}
                    onChange={() => setPayOption("klarna")}
                  />
                </label>
              </div>
              <div className="booking-next-row">
                <Button variant="primary" size="s" className="booking-next-btn" onClick={() => setConfirmed(true)}>
                  Next
                </Button>
              </div>
            </Card>

            <Card className="booking-step-card">
              <h2 className="booking-step-title">2. Add a payment method</h2>
            </Card>

            <Card className="booking-step-card">
              <h2 className="booking-step-title">3. Review your reservation</h2>
            </Card>
          </div>

          {/* Right Column: Summary Card STAY 2572 + Rare Find */}
          <aside className="booking-summary">
            <Card className="booking-summary-card">
              <div className="booking-stay-top">
                <img src={stayThumb} alt="STAY 2572" className="booking-stay-thumb" />
                <div>
                  <p className="booking-stay-name">STAY 2572</p>
                  <span className="booking-stay-meta" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <CardStarIcon /> 4.98 (487) · Guest favourite
                  </span>
                </div>
              </div>

              <div className="booking-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 4 }}>
                <strong style={{ fontSize: 14 }}>Free cancellation</strong>
                <span className="booking-stay-meta">
                  Cancel before 21 January for a full refund.{" "}
                  <Link variant="subtle" size="sm" href="#policy">Full policy</Link>
                </span>
              </div>

              <div className="booking-row">
                <div style={{ flex: 1 }}>
                  <strong style={{ fontSize: 14, display: "block" }}>Dates</strong>
                  {editingDates ? (
                    <TextInput value={dates} onChange={(e) => setDates(e.target.value)} size="sm" style={{ marginTop: 6 }} />
                  ) : (
                    <span className="booking-stay-meta">{dates}</span>
                  )}
                </div>
                <Button variant="tertiary" size="s" className="booking-change-btn" onClick={() => setEditingDates((v) => !v)}>
                  {editingDates ? "Save" : "Change"}
                </Button>
              </div>

              <div className="booking-row">
                <div style={{ flex: 1 }}>
                  <strong style={{ fontSize: 14, display: "block" }}>Guests</strong>
                  {editingGuests ? (
                    <TextInput value={guests} onChange={(e) => setGuests(e.target.value)} size="sm" style={{ marginTop: 6 }} />
                  ) : (
                    <span className="booking-stay-meta">{guests}</span>
                  )}
                </div>
                <Button variant="tertiary" size="s" className="booking-change-btn" onClick={() => setEditingGuests((v) => !v)}>
                  {editingGuests ? "Save" : "Change"}
                </Button>
              </div>

              <div className="booking-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 8 }}>
                <strong style={{ fontSize: 14 }}>Price details</strong>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                  <span className="booking-stay-meta">2 nights x £170.46</span>
                  <span>£340.91</span>
                </div>
              </div>

              <div className="booking-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 4 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, fontWeight: 600 }}>
                  <span>Total GBP</span>
                  <span>£340.91</span>
                </div>
                <div>
                  <Link variant="subtle" size="sm" href="#breakdown">Price breakdown</Link>
                </div>
              </div>
            </Card>

            <div className="booking-rare-find">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <path d="M8 1.5l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2 2-4.5z" />
              </svg>
              <span>Rare find! This place is usually booked</span>
            </div>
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
      {confirmed && (
        <div className="booking-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="booking-confirmed-title">
          <div className="booking-modal">
            <h2 id="booking-confirmed-title" className="booking-modal__title">Reservation Confirmed</h2>
            <p className="booking-modal__desc">
              STAY 2572 · 22–24 Jan 2027 · Total £340.91
              <br />
              Confirmation code: <strong>XWPQXVP29D</strong>
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 8 }}>
              <Button variant="secondary" size="s" onClick={() => setConfirmed(false)}>
                Close
              </Button>
              <Button variant="primary" size="s" onClick={() => window.location.assign("/")}>
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
