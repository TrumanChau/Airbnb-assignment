import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Review } from "./Review";

const meta = {
  title: "Components/Review",
  component: Review,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    type: "review",
  },
  argTypes: {
    type: { control: "inline-radio", options: ["review", "scale"] },
  },
} satisfies Meta<typeof Review>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    type: "review",
    avatar: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="20" fill="#D3D3D3" />
        <circle cx="20" cy="16" r="6" fill="#717171" />
        <path d="M8 34C8 26.268 14.268 20 22 20C29.732 20 36 26.268 36 34" fill="#717171" />
      </svg>
    ),
    name: "Hanna",
    date: "January 2023",
    comment: "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee.",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-review")).toBeInTheDocument();
  },
};

export const Scale: Story = {
  args: {
    type: "scale",
    ratings: [
      { label: "Cleanliness", score: 4.8 },
      { label: "Accuracy", score: 4.8 },
      { label: "Communication", score: 4.8 },
      { label: "Location", score: 4.8 },
      { label: "Check-in", score: 4.8 },
      { label: "Value", score: 4.8 },
    ],
  },
};

export const ScaleWithDifferentScores: Story = {
  args: {
    type: "scale",
    ratings: [
      { label: "Cleanliness", score: 5.0 },
      { label: "Accuracy", score: 4.5 },
      { label: "Communication", score: 4.0 },
      { label: "Location", score: 3.5 },
      { label: "Check-in", score: 4.8 },
      { label: "Value", score: 2.5 },
    ],
  },
};

/** Both variants side by side */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      <Review
        {...args}
        type="review"
        avatar={
          <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="20" fill="#D3D3D3" />
            <circle cx="20" cy="16" r="6" fill="#717171" />
            <path d="M8 34C8 26.268 14.268 20 22 20C29.732 20 36 26.268 36 34" fill="#717171" />
          </svg>
        }
        name="Hanna"
        date="January 2023"
        comment="We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee."
      />
      <Review
        {...args}
        type="scale"
        ratings={[
          { label: "Cleanliness", score: 4.8 },
          { label: "Accuracy", score: 4.8 },
          { label: "Communication", score: 4.8 },
          { label: "Location", score: 4.8 },
          { label: "Check-in", score: 4.8 },
          { label: "Value", score: 4.8 },
        ]}
      />
    </div>
  ),
};
