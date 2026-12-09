/* @ds-generated bdf1c6cef5079ffb — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Link (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Link } from "./Link";

const meta = {
  title: "Components/Link",
  component: Link,
  parameters: {
    layout: "centered",
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#222222" },
      ],
    },
  },
  tags: ["autodocs"],
  args: {
    onClick: fn(),
    href: "https://example.com",
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["subtle", "legal"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    icon: { control: "boolean" },
    disabled: { control: "boolean" },
    external: { control: "boolean" },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Simple: Story = {
  render: () => <Link href="https://example.com">Simple link</Link>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    await expect(link).toBeInTheDocument();
  },
};

export const SubtleMedium: Story = {
  args: {
    variant: "subtle",
    size: "md",
    children: "Cleaning fee",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    await expect(link).toBeInTheDocument();
  },
};

export const SubtleMediumWithIcon: Story = {
  args: {
    variant: "subtle",
    size: "md",
    icon: true,
    children: "Show more",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    await expect(link).toBeInTheDocument();
  },
};

export const LegalSmall: Story = {
  args: {
    variant: "legal",
    size: "sm",
    children: "Terms of Service",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    await expect(link).toBeInTheDocument();
  },
};

export const Focus: Story = {
  args: {
    variant: "subtle",
    size: "md",
    children: "Focus test",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    await expect(link).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  args: {
    variant: "subtle",
    size: "md",
    disabled: true,
    children: "Disabled link",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    await expect(link).toBeInTheDocument();
  },
};

export const External: Story = {
  args: {
    variant: "subtle",
    size: "md",
    external: true,
    children: "External link",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    await expect(link).toBeInTheDocument();
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Link variant="subtle" size="sm" href="https://example.com">Subtle Small</Link>
      <Link variant="subtle" size="md" href="https://example.com">Subtle Medium</Link>
      <Link variant="subtle" size="md" icon href="https://example.com">Show more</Link>
      <Link variant="legal" size="sm" href="https://example.com">Terms of Service</Link>
      <Link variant="subtle" size="md" disabled href="https://example.com">Disabled</Link>
    </div>
  ),
};
