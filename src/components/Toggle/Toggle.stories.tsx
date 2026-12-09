import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Toggle } from "./Toggle";

const FIGMA_URL =
  "https://www.figma.com/design/IQHZXtZVyTnT2kGpsUsgGm/?node-id=234-4190";

const meta = {
  title: "Components/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component: "Figma 234:4190 Toggle (48×32) & Figma 218:1869 Toggle with Labels (Subtext on/off).",
      },
    },
  },
  args: { defaultChecked: false, size: "md", onCheckedChange: fn() },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md"] },
    defaultChecked: { control: "boolean" },
    disabled: { control: "boolean" },
    label: { control: "text" },
    description: { control: "text" },
  },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { "aria-label": "Toggle" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const sw = canvas.getByTestId("ds-toggle");
    await userEvent.click(sw);
    await expect(args.onCheckedChange).toHaveBeenCalledWith(true);
  },
};

export const Checked: Story = {
  args: { defaultChecked: true, "aria-label": "Toggle checked" },
};

export const WithLabel: Story = {
  args: { label: "Translation", defaultChecked: false },
};

export const WithSubtext: Story = {
  args: {
    label: "Translation",
    description: "Automatically translate descriptions and reviews to English",
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: { label: "Translation", disabled: true },
};
