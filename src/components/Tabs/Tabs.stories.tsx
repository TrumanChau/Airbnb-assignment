import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Tabs } from "./Tabs";

// Dome icon from Figma (exact path)
const DomeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2.66667 6L8 11.3333L13.3333 6" stroke="currentColor" strokeWidth="1.77778" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { items: [{"id":"overview","label":"Overview","content":"One panel per tab. Use the arrow keys to move between tabs."},{"id":"tokens","label":"Tokens","content":"References semantic tokens only."},{"id":"policy","label":"Policy","content":"Guards G1–G16 check this."}], variant: "line", size: "md", orientation: "horizontal", onTabChange: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["line", "contained", "underline"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Line: Story = {
  args: { variant: "line" },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tabs")).toBeInTheDocument();
    const tabs = canvas.getAllByRole("tab");
    const secondTab = tabs[1];
    if (secondTab) {
      await userEvent.click(secondTab);
      await expect(args.onTabChange).toHaveBeenCalledTimes(1);
    }
  },
};

export const Contained: Story = {
  args: { variant: "contained" },
};

export const Underline: Story = {
  args: {
    variant: "underline",
    items: [
      { id: "stays", label: "Stays", icon: <DomeIcon />, content: "Stays content" },
      { id: "experiences", label: "Experiences", icon: <DomeIcon />, content: "Experiences content" },
      { id: "online", label: "Online Experiences", icon: <DomeIcon />, content: "Online content" },
    ],
  },
};

export const UnderlineNoIcons: Story = {
  args: {
    variant: "underline",
    items: [
      { id: "stays", label: "Stays", content: "Stays content" },
      { id: "experiences", label: "Experiences", content: "Experiences content" },
      { id: "online", label: "Online Experiences", content: "Online content" },
    ],
  },
};

export const Focus: Story = {
  args: { variant: "underline" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole("tab");
    await userEvent.tab();
    await expect(tabs[0]).toHaveFocus();
  },
};

/** Every Figma variant side by side, to compare with Figma — Variant × Size. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["line","contained","underline"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {(["sm","md"] as const).map((size) => (
            <Tabs key={size} {...args} variant={variant} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};

/* Figma 의 State variant(hover, focus, selected)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
