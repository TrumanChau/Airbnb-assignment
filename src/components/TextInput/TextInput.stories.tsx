import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { TextInput } from "./TextInput";

const meta = {
  title: "Components/TextInput",
  component: TextInput,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    label: "Label",
    placeholder: "Placeholder",
    helperText: "Helper text",
    onChange: fn(),
  },
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    helperText: { control: "text" },
    error: { control: "boolean" },
    errorMessage: { control: "text" },
    icon: { control: "inline-radio", options: [null, "calendar"] },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-textinput")).toBeInTheDocument();
  },
};

export const Filled: Story = {
  args: { defaultValue: "Filled value" },
};

export const WithIcon: Story = {
  args: { icon: "calendar" },
};

export const Error: Story = {
  args: {
    error: true,
    errorMessage: "This field is required",
  },
};

export const ErrorWithIcon: Story = {
  args: {
    error: true,
    errorMessage: "Please enter a valid date",
    icon: "calendar",
  },
};

export const Disabled: Story = {
  args: { disabled: true },
};

/** Every Figma variant side by side, to compare with Figma. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 24, maxWidth: 400 }}>
      <TextInput {...args} label="Default" placeholder="Default state" />
      <TextInput {...args} label="Filled" defaultValue="Filled value" />
      <TextInput {...args} label="With Icon" icon="calendar" placeholder="Select date" />
      <TextInput {...args} label="Error" error errorMessage="This field is required" />
      <TextInput {...args} label="Error + Icon" error errorMessage="Invalid date" icon="calendar" />
      <TextInput {...args} label="Disabled" disabled placeholder="Disabled" />
    </div>
  ),
};
