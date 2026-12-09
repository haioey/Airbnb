import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { DropDown } from "./DropDown";

const meta = {
  title: "Components/DropDown",
  component: DropDown,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    onClick: fn(),
  },
} satisfies Meta<typeof DropDown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Placeholder text",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const dropDown = canvas.getByTestId("ds-drop-down");
    await expect(dropDown).toBeInTheDocument();
    await userEvent.click(dropDown);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const WithLabel: Story = {
  args: {
    label: "Label",
    children: "Placeholder text",
  },
};

export const WithLeftIcon: Story = {
  args: {
    leftIcon: (
      <svg viewBox="0 0 42 31" width="40" height="29" aria-hidden focusable="false">
        <rect x="1" y="1" width="40" height="29" rx="2" strokeWidth="2" stroke="#B0B0B0" fill="none" />
        <line x1="2" y1="7" x2="40" y2="7" strokeWidth="2" stroke="#B0B0B0" />
        <circle cx="32" cy="25" r="1" fill="#B0B0B0" />
        <circle cx="36" cy="25" r="1" fill="#B0B0B0" />
      </svg>
    ),
    children: "Placeholder text",
  },
};

export const WithLabelAndIcon: Story = {
  args: {
    label: "Label",
    leftIcon: (
      <svg viewBox="0 0 42 31" width="40" height="29" aria-hidden focusable="false">
        <rect x="1" y="1" width="40" height="29" rx="2" strokeWidth="2" stroke="#B0B0B0" fill="none" />
        <line x1="2" y1="7" x2="40" y2="7" strokeWidth="2" stroke="#B0B0B0" />
        <circle cx="32" cy="25" r="1" fill="#B0B0B0" />
        <circle cx="36" cy="25" r="1" fill="#B0B0B0" />
      </svg>
    ),
    children: "Placeholder text",
  },
};

export const Loading: Story = {
  args: {
    loading: true,
    children: "Placeholder text",
  },
};

export const LoadingWithIcon: Story = {
  args: {
    loading: true,
    leftIcon: (
      <svg viewBox="0 0 42 31" width="40" height="29" aria-hidden focusable="false">
        <rect x="1" y="1" width="40" height="29" rx="2" strokeWidth="2" stroke="#B0B0B0" fill="none" />
        <line x1="2" y1="7" x2="40" y2="7" strokeWidth="2" stroke="#B0B0B0" />
        <circle cx="32" cy="25" r="1" fill="#B0B0B0" />
        <circle cx="36" cy="25" r="1" fill="#B0B0B0" />
      </svg>
    ),
    children: "Placeholder text",
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", width: "520px" }}>
      <DropDown>Default</DropDown>
      <DropDown label="With Label">Placeholder text</DropDown>
      <DropDown leftIcon={<svg viewBox="0 0 42 31" width="40" height="29"><rect x="1" y="1" width="40" height="29" rx="2" strokeWidth="2" stroke="#B0B0B0" fill="none" /></svg>}>
        With Icon
      </DropDown>
      <DropDown label="Label" leftIcon={<svg viewBox="0 0 42 31" width="40" height="29"><rect x="1" y="1" width="40" height="29" rx="2" strokeWidth="2" stroke="#B0B0B0" fill="none" /></svg>}>
        Label + Icon
      </DropDown>
      <DropDown loading>Loading</DropDown>
    </div>
  ),
};
