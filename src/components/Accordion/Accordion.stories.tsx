/* @ds-generated dae051d58547f532 — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Accordion (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Accordion } from "./Accordion";
import { Link } from "../Link";

/* Figma 208:3154 copy, verbatim. The underlined line is consumer content passed through
   `content: ReactNode`, so this part adds no CSS for it — kit Link renders --color-primary,
   not the source's #222222 (plan Q-05, accepted difference). */
const AIRCOVER = (
  <>
    <p>
      AirCover is comprehensive protection included for free with every booking. It includes
      protection from Host cancellations, listing inaccuracies, and other issues like trouble
      checking in, as well as a 24-hour safety line.
    </p>
    <p>
      <Link variant="legal" href="https://www.airbnb.com/aircover">
        Learn more about how AirCover protects your booking
      </Link>
    </p>
  </>
);

/* Three rows so Tab and arrow order can be asserted, and so a disabled row can prove it is
   skipped. The plays address them by position, never by their text. */
const THREE_ITEMS = [
  { id: "aircover", title: "What is AirCover?", content: AIRCOVER },
  { id: "host", title: "What if the Host cancels?", content: AIRCOVER },
  { id: "checkin", title: "How does check-in work?", content: AIRCOVER, disabled: true },
];

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A stack of titled sections that open and close. Figma 208:3237 (State=Open / State=Closed) is the md + end contract.",
      },
    },
  },
  /* Source canvas: the parent of 208:3237 in screen 35:1850 is --color-bg, and the part is 628 wide.
     The background comes from the story, never from component CSS. */
  decorators: [
    (Story) => (
      <div style={{ minHeight: "100vh", background: "var(--color-bg)", padding: 32 }}>
        <div style={{ width: 628, maxWidth: "100%" }}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    items: [{ id: "aircover", title: "What is AirCover?", content: AIRCOVER }],
    size: "md",
    align: "end",
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    align: { control: "inline-radio", options: ["start", "end"] },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 208:3236 — State=Open. */
export const Open: Story = {
  args: { defaultOpen: ["aircover"] },
  play: async ({ canvasElement }) => {
    const accordion = within(canvasElement).getByTestId("ds-accordion");
    const canvas = within(accordion);
    await expect(canvas.getByRole("button")).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByRole("region")).toBeVisible();
  },
};

/** Figma 208:3235 — State=Closed, the resting state. */
export const Closed: Story = {
  play: async ({ canvasElement }) => {
    const accordion = within(canvasElement).getByTestId("ds-accordion");
    const canvas = within(accordion);
    await expect(canvas.getByRole("button")).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.getByRole("region", { hidden: true })).not.toBeVisible();
  },
};

/** The two states are one real behaviour, not two static pictures. */
export const Toggle: Story = {
  play: async ({ args, canvasElement }) => {
    const accordion = within(canvasElement).getByTestId("ds-accordion");
    const trigger = within(accordion).getByRole("button");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

/** Enter is native to the real <button>; arrows move between enabled titles only and wrap. */
export const Keyboard: Story = {
  args: { items: THREE_ITEMS },
  play: async ({ canvasElement }) => {
    const accordion = within(canvasElement).getByTestId("ds-accordion");
    const triggers = within(accordion).getAllByRole("button");
    await expect(triggers).toHaveLength(3);
    const [first, second, third] = triggers;
    if (!first || !second || !third) throw new Error("Accordion: expected three triggers");

    first.focus();
    await expect(first).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(first).toHaveAttribute("aria-expanded", "true");

    await userEvent.keyboard("{ArrowDown}");
    await expect(second).toHaveFocus();
    // Wraps back to the first, because the disabled third row is never a stop.
    await userEvent.keyboard("{ArrowDown}");
    await expect(first).toHaveFocus();
    await userEvent.keyboard("{End}");
    await expect(second).toHaveFocus();
    await userEvent.keyboard("{Home}");
    await expect(first).toHaveFocus();
    await expect(third).toBeDisabled();
  },
};

export const Disabled: Story = {
  args: { items: THREE_ITEMS, disabled: true },
  play: async ({ args, canvasElement }) => {
    const accordion = within(canvasElement).getByTestId("ds-accordion");
    const triggers = within(accordion).getAllByRole("button");
    await expect(triggers).toHaveLength(3);
    const [first] = triggers;
    if (!first) throw new Error("Accordion: expected a trigger");
    await expect(first).toBeDisabled();
    await userEvent.click(first);
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

/** The size scale has no Figma source; only md is the source contract. */
export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 24 }}>
      {(["sm", "md", "lg"] as const).map((size) => (
        <Accordion key={size} {...args} size={size} defaultOpen={["aircover"]} />
      ))}
    </div>
  ),
};

/** The source puts the chevron after the title, which is align="end". */
export const Align: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 24 }}>
      {(["end", "start"] as const).map((align) => (
        <Accordion key={align} {...args} align={align} defaultOpen={["aircover"]} />
      ))}
    </div>
  ),
};

/** Real cells only: State is the source's own axis and defaultOpen genuinely drives it. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 24 }}>
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} style={{ display: "grid", gap: 24 }}>
          <Accordion {...args} size={size} />
          <Accordion {...args} size={size} defaultOpen={["aircover"]} />
        </div>
      ))}
    </div>
  ),
};
