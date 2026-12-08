import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Dropdown } from "./Dropdown";

const meta = {
  title: "Components/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { story: { inline: false, iframeHeight: 560 } },
  },
  args: { label: "Design system", items: [{"value":"figma","label":"Figma"},{"value":"tokens","label":"Design tokens"},{"value":"storybook","label":"Storybook"},{"value":"codeconnect","label":"Code Connect"}], type: "default", size: "md", disabled: false, invalid: false, loading: false, icon: "chevron" },
  argTypes: {
    type: { control: "inline-radio", options: ["default", "inline"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
    invalid: { control: "boolean" },
    loading: { control: "boolean" },
    icon: { control: "inline-radio", options: [null, "chevron", "cc"] },
    label: { control: "text" },
  },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { type: "default" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dropdown")).toBeInTheDocument();
  },
};

export const Inline: Story = {
  args: { type: "inline" },
};

export const WithCcIcon: Story = {
  args: { icon: "cc" },
};

export const NoIcon: Story = {
  args: { icon: null },
};

export const Loading: Story = {
  args: { loading: true },
};

export const Disabled: Story = { args: { disabled: true } };

export const Invalid: Story = { args: { invalid: true } };

export const Native: Story = {
  args: { native: true },
};

export const NativeWithCcIcon: Story = {
  args: { native: true, icon: "cc" },
};

/** Every Figma variant side by side, to compare with Figma. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 24, maxWidth: 600 }}>
      <Dropdown {...args} label="Custom Default" icon="chevron" />
      <Dropdown {...args} label="Custom CC Icon" icon="cc" />
      <Dropdown {...args} label="Custom No Icon" icon={null} />
      <Dropdown {...args} label="Custom Loading" loading />
      <Dropdown {...args} label="Custom Disabled" disabled />
      <Dropdown {...args} label="Custom Invalid" invalid />
      <Dropdown {...args} label="Native Default" native icon="chevron" />
      <Dropdown {...args} label="Native CC Icon" native icon="cc" />
    </div>
  ),
};

/* Figma 의 State variant(hover, focus, invalid, readOnly)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
