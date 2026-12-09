import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { DropDown, DropDownMenu, DropDownOpen } from "./DropDown";

const meta = {
  title: "Components/DropDown",
  component: DropDown,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/IQHZXtZVyTnT2kGpsUsgGm/?node-id=233-1865",
    },
  },
  tags: ["autodocs"],
  args: {
    onClick: fn(),
  },
} satisfies Meta<typeof DropDown>;

export default meta;
type Story = StoryObj<typeof meta>;

const CcIcon = () => (
  <svg viewBox="0 0 42 31" width="40" height="29" aria-hidden focusable="false">
    <rect x="1" y="1" width="40" height="29" rx="2" strokeWidth="2" stroke="var(--color-border-strong)" fill="none" />
    <line x1="2" y1="7" x2="40" y2="7" strokeWidth="2" stroke="var(--color-border-strong)" />
    <circle cx="32" cy="25" r="1" fill="var(--color-border-strong)" />
    <circle cx="36" cy="25" r="1" fill="var(--color-border-strong)" />
  </svg>
);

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
    leftIcon: <CcIcon />,
    children: "Placeholder text",
  },
};

export const WithLabelAndIcon: Story = {
  args: {
    label: "Label",
    leftIcon: <CcIcon />,
    children: "Placeholder text",
  },
};

export const Loading: Story = {
  args: {
    loading: true,
    children: "Placeholder text",
  },
};

/** Figma 233:1943 "Menu / Open" */
export const MenuOpen: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [selected, setSelected] = useState("1");
    return (
      <DropDownMenu
        items={[
          { id: "1", label: "Placeholder text", leftIcon: <CcIcon />, selected: selected === "1" },
          { id: "2", label: "Placeholder text", leftIcon: <CcIcon />, selected: selected === "2" },
          { id: "3", label: "Placeholder text", leftIcon: <CcIcon />, selected: selected === "3" },
        ]}
        onSelectItem={setSelected}
      />
    );
  },
};

/** Figma 237:2184 "Drop down / Open" */
export const AccountMenuOpen: Story = {
  parameters: { controls: { disable: true } },
  render: () => <DropDownOpen onAction={fn()} />,
};
