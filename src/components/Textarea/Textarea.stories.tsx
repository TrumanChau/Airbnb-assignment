import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Textarea } from "./Textarea";

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { label: "Message the host", placeholder: "Optional placeholder text", helperText: "", rows: 5, size: "md", invalid: false },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    helperText: { control: "text" },
    invalid: { control: "boolean" },
    label: { control: "text" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-textarea")).toBeInTheDocument();
  },
};

export const WithHelperText: Story = {
  args: { helperText: "This is helper text" },
};

export const Invalid: Story = {
  args: { invalid: true, helperText: "This field is required" },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Sm: Story = {
  args: { size: "sm" },
};

export const Md: Story = {
  args: { size: "md" },
};

export const Lg: Story = {
  args: { size: "lg" },
};

/** All states side by side */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 24, maxWidth: 700 }}>
      <Textarea {...args} label="Default" />
      <Textarea {...args} label="With Helper Text" helperText="This is helper text" />
      <Textarea {...args} label="Invalid" invalid helperText="This field is required" />
      <Textarea {...args} label="Disabled" disabled />
    </div>
  ),
};

/* Figma 의 State variant(hover, focus, invalid, readOnly)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
