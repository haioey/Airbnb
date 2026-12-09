import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Navigation } from "./Navigation";

const FIGMA_URL =
  "https://www.figma.com/design/IQHZXtZVyTnT2kGpsUsgGm/?node-id=235-2441";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Figma 235:2441 Navigation — Main Navigation, Stays Navigation, and Expanded Stays Navigation." } },
  },
  args: { variant: "main" },
  argTypes: {
    variant: { control: "inline-radio", options: ["main", "stays", "expanded"] },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MainNavigation: Story = {
  parameters: { layout: "fullscreen" },
  args: { variant: "main" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-navigation")).toBeInTheDocument();
  },
};

export const StaysNavigation: Story = {
  args: { variant: "stays" },
};

export const ExpandedStaysNavigation: Story = {
  args: { variant: "expanded" },
};
