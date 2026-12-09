import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Card, CardHeartIcon, CardStarIcon } from "./Card";
import { Button } from "../Button";

const FIGMA_URL =
  "https://www.figma.com/design/IQHZXtZVyTnT2kGpsUsgGm/?node-id=238-2378";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Figma 238:2378 Card — Default, Discount, Map, Sleep, Reservation, and Reservation Confirmation variants." } },
  },
  args: { variant: "default", padding: "sm", children: "Card" },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "elevated", "outlined"] },
    padding: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultCard: Story = {
  render: () => (
    <Card className="ds-card--listing">
      <div className="ds-card__media">
        <span className="ds-card__heart"><CardHeartIcon /></span>
        <div className="ds-card__dots">
          <span className="ds-card__dot ds-card__dot--active" />
          <span className="ds-card__dot" />
          <span className="ds-card__dot" />
          <span className="ds-card__dot" />
        </div>
      </div>
      <div className="ds-card__body">
        <div className="ds-card__header-row">
          <p className="ds-card__title">Groveland, California</p>
          <span className="ds-card__rating"><CardStarIcon /> 4.91</span>
        </div>
        <p className="ds-card__meta">Yosemite National Park</p>
        <p className="ds-card__meta">Oct 23 - 28</p>
        <div className="ds-card__price-row">
          <strong>$289</strong>
          <span>night</span>
        </div>
      </div>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

export const DiscountCard: Story = {
  render: () => (
    <Card className="ds-card--listing ds-card--discount">
      <div className="ds-card__media">
        <span className="ds-card__badge">Superhost</span>
        <span className="ds-card__heart"><CardHeartIcon /></span>
        <div className="ds-card__dots">
          <span className="ds-card__dot ds-card__dot--active" />
          <span className="ds-card__dot" />
          <span className="ds-card__dot" />
          <span className="ds-card__dot" />
        </div>
      </div>
      <div className="ds-card__body">
        <div className="ds-card__header-row">
          <p className="ds-card__title">Private room in San Francisco</p>
          <span className="ds-card__rating"><CardStarIcon /> 4.91 (484)</span>
        </div>
        <p className="ds-card__meta">Private Room &amp; Balcony-Connected...</p>
        <p className="ds-card__meta">1 queen bed · Oct 23 - 28</p>
        <div className="ds-card__price-row">
          <strong className="ds-card__strike">$289</strong>
          <strong>$240</strong>
          <span>night · $120 total</span>
        </div>
      </div>
    </Card>
  ),
};

export const MapCard: Story = {
  render: () => (
    <Card className="ds-card--map">
      <div className="ds-card__media">
        <span className="ds-card__heart"><CardHeartIcon /></span>
        <div className="ds-card__dots">
          <span className="ds-card__dot ds-card__dot--active" />
          <span className="ds-card__dot" />
          <span className="ds-card__dot" />
        </div>
      </div>
      <div className="ds-card__body">
        <div className="ds-card__header-row">
          <p className="ds-card__title">Groveland, California</p>
          <span className="ds-card__rating"><CardStarIcon /> 4.91</span>
        </div>
        <div className="ds-card__price-row">
          <strong>$289</strong>
          <span>night · Apr 17-22</span>
        </div>
      </div>
    </Card>
  ),
};

export const SleepCard: Story = {
  render: () => (
    <Card className="ds-card--listing ds-card--sleep">
      <div className="ds-card__media" />
      <div className="ds-card__body">
        <p className="ds-card__title">Bedroom 2</p>
        <p className="ds-card__meta">2 single beds</p>
      </div>
    </Card>
  ),
};

export const ReservationCard: Story = {
  render: () => (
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
          <div className="ds-card__picker-cell">
            <span className="ds-card__picker-label">CHECK-IN</span>
            <span className="ds-card__picker-value">2/6/2023</span>
          </div>
          <div className="ds-card__picker-cell">
            <span className="ds-card__picker-label">CHECKOUT</span>
            <span className="ds-card__picker-value">2/11/2023</span>
          </div>
        </div>
        <div className="ds-card__picker-cell">
          <span className="ds-card__picker-label">GUESTS</span>
          <span className="ds-card__picker-value">1 guest</span>
        </div>
      </div>
      <Button variant="primary" size="l" style={{ width: "100%" }}>Reserve</Button>
      <p className="ds-card__note">You won’t be charged yet</p>
      <div className="ds-card__fee-list">
        <div className="ds-card__fee-row">
          <span className="ds-card__fee-label">$500 x 5 nights</span>
          <span>$2,500</span>
        </div>
        <div className="ds-card__fee-row">
          <span className="ds-card__fee-label">Long stay discount</span>
          <span className="ds-card__fee-discount">-$300</span>
        </div>
        <div className="ds-card__fee-row">
          <span className="ds-card__fee-label">Cleaning fee</span>
          <span>$200</span>
        </div>
        <div className="ds-card__fee-row">
          <span className="ds-card__fee-label">Service fee</span>
          <span>$0</span>
        </div>
      </div>
      <hr className="ds-card__divider" />
      <div className="ds-card__total-row">
        <span>Total before taxes</span>
        <span>$2,400</span>
      </div>
    </Card>
  ),
};

export const ReservationConfirmationCard: Story = {
  render: () => (
    <Card variant="elevated" className="ds-card--confirmation">
      <div className="ds-card__conf-top">
        <div className="ds-card__conf-thumb" />
        <div className="ds-card__conf-info">
          <div>
            <p className="ds-card__meta" style={{ fontSize: 12 }}>Entire cabin</p>
            <p className="ds-card__title">Glacier Pines Cabin (New Hot Tub Installed!)</p>
          </div>
          <span className="ds-card__rating">
            <CardStarIcon /> 4.66 (110 reviews) · Superhost
          </span>
        </div>
      </div>
      <hr className="ds-card__divider" />
      <p className="ds-card__meta">Your booking is protected by AirCover</p>
      <hr className="ds-card__divider" />
      <strong style={{ fontSize: 22 }}>Price details</strong>
      <div className="ds-card__fee-list">
        <div className="ds-card__fee-row">
          <span className="ds-card__fee-label">$500 x 5 nights</span>
          <span>$2,500</span>
        </div>
        <div className="ds-card__fee-row">
          <span className="ds-card__fee-label">Long stay discount</span>
          <span className="ds-card__fee-discount">-$300</span>
        </div>
        <div className="ds-card__fee-row">
          <span className="ds-card__fee-label">Cleaning fee</span>
          <span>$200</span>
        </div>
        <div className="ds-card__fee-row">
          <span className="ds-card__fee-label">Service fee</span>
          <span>$0</span>
        </div>
      </div>
      <hr className="ds-card__divider" />
      <div className="ds-card__total-row">
        <span>Total (USD)</span>
        <span>$2,400</span>
      </div>
    </Card>
  ),
};
