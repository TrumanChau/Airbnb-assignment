import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { PropertyTypeIcon } from "./PropertyTypeIcon";

const meta = {
  title: "Components/PropertyTypeIcon",
  component: PropertyTypeIcon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    type: "house",
  },
  argTypes: {
    type: { control: "inline-radio", options: ["house", "apartment", "guesthouse", "hotel"] },
  },
} satisfies Meta<typeof PropertyTypeIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const House: Story = {
  args: { type: "house" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-property-type-icon")).toBeInTheDocument();
  },
};

export const Apartment: Story = {
  args: { type: "apartment" },
};

export const Guesthouse: Story = {
  args: { type: "guesthouse" },
};

export const Hotel: Story = {
  args: { type: "hotel" },
};

/** All variants side by side */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
      <PropertyTypeIcon {...args} type="house" />
      <PropertyTypeIcon {...args} type="apartment" />
      <PropertyTypeIcon {...args} type="guesthouse" />
      <PropertyTypeIcon {...args} type="hotel" />
    </div>
  ),
};
