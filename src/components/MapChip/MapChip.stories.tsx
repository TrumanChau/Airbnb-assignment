import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { MapChip } from "./MapChip";

const meta = {
  title: "Components/MapChip",
  component: MapChip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    price: "$99",
    selected: false,
    viewed: false,
    favorited: false,
    onClick: fn(),
  },
  argTypes: {
    selected: { control: "boolean" },
    viewed: { control: "boolean" },
    favorited: { control: "boolean" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof MapChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-map-chip");
    await expect(chip).toBeInTheDocument();
    await userEvent.click(chip);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Selected: Story = {
  args: { selected: true },
};

export const Viewed: Story = {
  args: { viewed: true },
};

export const Favorited: Story = {
  args: { favorited: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};

/** All states side by side */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
      <MapChip {...args} price="$99" />
      <MapChip {...args} price="$149" selected />
      <MapChip {...args} price="$79" viewed />
      <MapChip {...args} price="$199" favorited />
      <MapChip {...args} price="$59" disabled />
    </div>
  ),
};
