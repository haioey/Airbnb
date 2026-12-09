import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { MapChip } from "./MapChip";

const meta = {
  title: "Components/MapChip",
  component: MapChip,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    selected: { control: "boolean" },
    viewed: { control: "boolean" },
    favorited: { control: "boolean" },
  },
  args: {
    onClick: fn(),
  },
} satisfies Meta<typeof MapChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "$99",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-map-chip");
    await expect(chip).toBeInTheDocument();
    await userEvent.click(chip);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Selected: Story = {
  args: {
    children: "$99",
    selected: true,
  },
};

export const Viewed: Story = {
  args: {
    children: "$99",
    viewed: true,
  },
};

export const Favorited: Story = {
  args: {
    children: "$99",
    favorited: true,
  },
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
      <MapChip>$99</MapChip>
      <MapChip selected>$99</MapChip>
      <MapChip viewed>$99</MapChip>
      <MapChip favorited>$99</MapChip>
    </div>
  ),
};
