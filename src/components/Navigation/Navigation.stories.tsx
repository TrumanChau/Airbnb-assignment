import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Navigation } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  args: {
    onSearch: fn(),
  },
  argTypes: {
    type: { control: "inline-radio", options: ["main", "stays", "expanded"] },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: {
    type: "main",
    logo: (
      <svg width="102" height="32" viewBox="0 0 102 32" fill="none" aria-label="Airbnb">
        <path d="M29.5 16.5C29.5 16.5 25.5 8.5 21.5 8.5C17.5 8.5 15.5 12.5 15.5 16.5C15.5 20.5 17.5 24.5 21.5 24.5C25.5 24.5 29.5 16.5 29.5 16.5Z" fill="#FF385C"/>
        <text x="35" y="22" fontFamily="Arial" fontSize="18" fontWeight="bold" fill="#FF385C">airbnb</text>
      </svg>
    ),
    actions: (
      <button type="button" style={{ padding: "8px 16px", border: "1px solid #DDDDDD", borderRadius: "20px", background: "white", cursor: "pointer" }}>
        Menu
      </button>
    ),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-navigation")).toBeInTheDocument();
    const searchButton = canvas.getByLabelText("Search");
    await userEvent.click(searchButton);
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
  },
};

export const Stays: Story = {
  args: {
    type: "stays",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-navigation")).toBeInTheDocument();
    const searchButton = canvas.getByLabelText("Search");
    await userEvent.click(searchButton);
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
  },
};

export const Expanded: Story = {
  args: {
    type: "expanded",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-navigation")).toBeInTheDocument();
    const searchButton = canvas.getByLabelText("Search");
    await userEvent.click(searchButton);
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
  },
};

/** All variants side by side */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 32, padding: 32 }}>
      <Navigation {...args} type="main" logo={<span style={{ fontSize: 24, fontWeight: "bold", color: "#FF385C" }}>airbnb</span>} />
      <Navigation {...args} type="stays" />
      <Navigation {...args} type="expanded" />
    </div>
  ),
};
