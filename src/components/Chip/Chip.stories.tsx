import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Chip } from "./Chip";

const meta = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    children: "Chip",
    selected: false,
    onClick: fn(),
  },
  argTypes: {
    selected: { control: "boolean" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
    await userEvent.click(chip);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Selected: Story = {
  args: { selected: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const SelectedDisabled: Story = {
  args: { selected: true, disabled: true },
};

/** Interactive chip that toggles selected state */
export const Interactive: Story = {
  render: (args) => {
    const [selected, setSelected] = React.useState(args.selected ?? false);
    return (
      <Chip {...args} selected={selected} onClick={() => setSelected(!selected)}>
        {args.children}
      </Chip>
    );
  },
};

/** All states side by side */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
      <Chip {...args}>Default</Chip>
      <Chip {...args} selected>Selected</Chip>
      <Chip {...args} disabled>Disabled</Chip>
      <Chip {...args} selected disabled>Selected + Disabled</Chip>
    </div>
  ),
};

import React from "react";
