import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Chips } from "./Chips";

const FIGMA_URL =
  "https://www.figma.com/design/IQHZXtZVyTnT2kGpsUsgGm/?node-id=234-2568";

const meta = {
  title: "Components/Chips",
  component: Chips,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Figma 234:2568 Chips — Default, Hover, Pressed, Select, and Focus states." } },
  },
  args: { selected: false, disabled: false, children: "Hotels", onClick: fn() },
  argTypes: {
    selected: { control: "boolean" },
    disabled: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Chips>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-chips"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Selected: Story = {
  args: { selected: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const FilterGroup: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const options = ["Hotels", "Motel", "Guesthouse", "Resort"];
    const [active, setActive] = useState("Hotels");
    return (
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {options.map((label) => (
          <Chips key={label} selected={active === label} onClick={() => setActive(label)}>
            {label}
          </Chips>
        ))}
      </div>
    );
  },
};
