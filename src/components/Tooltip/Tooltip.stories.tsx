import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Tooltip } from "./Tooltip";

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { story: { inline: false, iframeHeight: 360 } },
  },
  args: {
    label: "Get to know Jane better through reviews. Reviews can only be left by past guests or hosts.",
    children: "Token rules",
    align: "top",
    color: "white",
    onClose: fn(),
  },
  argTypes: {
    align: { control: "inline-radio", options: ["top", "bottom", "left", "right"] },
    color: { control: "inline-radio", options: ["white", "black"] },
    title: { control: "text" },
    label: { control: "text" },
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Top: Story = {
  args: { align: "top" },
  play: async ({ canvasElement }) => {
    const canvas = within(document.body);
    void canvasElement;
    await expect(canvas.getByTestId("ds-tooltip")).toBeInTheDocument();
  },
};

export const Bottom: Story = {
  args: { align: "bottom" },
};

export const Left: Story = {
  args: { align: "left" },
};

export const Right: Story = {
  args: { align: "right" },
};

export const White: Story = {
  args: { color: "white" },
};

export const Black: Story = {
  args: { color: "black" },
};

export const WithTitle: Story = {
  args: { title: "About reviews" },
};

export const WithTitleAndBlack: Story = {
  args: { title: "About reviews", color: "black" },
};

export const CloseButton: Story = {
  args: { onClose: fn() },
  play: async ({ args }) => {
    const canvas = within(document.body);
    const closeButton = canvas.getByLabelText("Close tooltip");
    await userEvent.click(closeButton);
    await expect(args.onClose).toHaveBeenCalledTimes(1);
  },
};

/** Every Figma variant side by side, to compare with Figma — Align × Color × Title. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 32, padding: 32 }}>
      {(["top", "bottom", "left", "right"] as const).map((align) => (
        <div key={align} style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <Tooltip {...args} align={align} color="white" />
          <Tooltip {...args} align={align} color="black" />
          <Tooltip {...args} align={align} color="white" title="About reviews" />
          <Tooltip {...args} align={align} color="black" title="About reviews" />
        </div>
      ))}
    </div>
  ),
};

/* Figma 의 State variant(visible)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
