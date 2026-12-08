import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Button } from "./Button";

const FIGMA_URL =
  "https://www.figma.com/design/asKVROx6QckpsQ6M5FmsVB/Airbnb-UI-Kit--Community-?node-id=238-2153";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A button that runs the main action. Use only one Primary button per screen." } },
  },
  args: { variant: "primary", size: "l", hasIcon: false, loading: false, children: "Button", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "outline", "tertiary"] },
    size: { control: "inline-radio", options: ["l", "m", "s"] },
    hasIcon: { control: "boolean" },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary", size: "l" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const PrimarySmall: Story = {
  args: { variant: "primary", size: "s" },
};

export const Secondary: Story = {
  args: { variant: "secondary" },
};

export const Tertiary: Story = {
  args: { variant: "tertiary" },
};

export const Link: Story = {
  args: { variant: "link" },
};

export const Disabled: Story = {
  args: { variant: "primary", disabled: true },
};

export const Loading: Story = {
  args: { variant: "primary", loading: true },
};

export const LoadingSmall: Story = {
  args: { variant: "primary", size: "s", loading: true },
};

/** Hover state - hover over the button to see the effect */
export const Hover: Story = {
  args: { variant: "primary" },
  parameters: {
    pseudo: { hover: true },
  },
};

/** Focus state - tab to the button to see the focus ring */
export const Focus: Story = {
  args: { variant: "primary" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    button.focus();
    await expect(button).toHaveFocus();
  },
};

/** Pressed state - click and hold to see the effect */
export const Pressed: Story = {
  args: { variant: "primary" },
  parameters: {
    pseudo: { active: true },
  },
};

export const HasIcon: Story = { args: { hasIcon: true } };

/** Every Figma variant side by side, to compare with Figma — Type × Size. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["primary", "secondary", "tertiary", "link"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {(["l", "m", "s"] as const).map((size) => (
            <Button key={size} {...args} variant={variant} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};

/** All states for primary button */
export const States: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
      <Button {...args}>Default</Button>
      <Button {...args} disabled>Disabled</Button>
      <Button {...args} loading>Loading</Button>
    </div>
  ),
};
