import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Card } from "./Card";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    type: "default",
    image: "",
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: "$289",
    priceUnit: "night",
    rating: 4.91,
    favorite: false,
    onFavorite: fn(),
  },
  argTypes: {
    type: { control: "inline-radio", options: ["default", "sleep", "reservation", "confirmation", "discount", "map"] },
    favorite: { control: "boolean" },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    const favoriteButton = canvas.getByRole("button", { name: /favorites/i });
    await userEvent.click(favoriteButton);
    await expect(args.onFavorite).toHaveBeenCalledTimes(1);
  },
};

export const Sleep: Story = {
  args: {
    type: "sleep",
    title: "Cozy Cabin",
    beds: "2 single beds",
    dates: "Nov 5 - 10",
    price: "$150",
    rating: 4.85,
  },
};

export const Reservation: Story = {
  args: {
    type: "reservation",
    title: "Luxury Villa",
    dates: "Feb 25 - 27, 2023",
    price: "$2,600",
    originalPrice: "$500",
    totalPrice: "$2,400",
    rating: 4.99,
    reviews: "337 reviews",
  },
};

export const Confirmation: Story = {
  args: {
    type: "confirmation",
    title: "Beach House",
    host: "John",
    dates: "Dec 15 - 20, 2023",
    price: "$450",
    rating: 4.66,
    reviews: "(110 reviews)",
  },
};

export const Discount: Story = {
  args: {
    type: "discount",
    title: "Mountain Retreat",
    subtitle: "Colorado",
    dates: "Jan 10 - 15",
    price: "$120",
    originalPrice: "$289",
    totalPrice: "$120 total",
    rating: 4.78,
    reviews: "(484)",
  },
};

export const Map: Story = {
  args: {
    type: "map",
    title: "Seoul, South Korea",
    dates: "Apr 17 - 22",
    price: "$99",
    rating: 4.9,
  },
};

/** All card types side by side */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
      <Card {...args} type="default" title="Groveland, California" subtitle="Yosemite National Park" dates="Oct 23 - 28" price="$289" rating={4.91} />
      <Card {...args} type="sleep" title="Cozy Cabin" beds="2 single beds" dates="Nov 5 - 10" price="$150" rating={4.85} />
      <Card {...args} type="reservation" title="Luxury Villa" dates="Feb 25 - 27, 2023" price="$2,600" originalPrice="$500" totalPrice="$2,400" rating={4.99} reviews="337 reviews" />
      <Card {...args} type="confirmation" title="Beach House" host="John" dates="Dec 15 - 20, 2023" price="$450" rating={4.66} reviews="(110 reviews)" />
      <Card {...args} type="discount" title="Mountain Retreat" subtitle="Colorado" dates="Jan 10 - 15" price="$120" originalPrice="$289" totalPrice="$120 total" rating={4.78} reviews="(484)" />
      <Card {...args} type="map" title="Seoul, South Korea" dates="Apr 17 - 22" price="$99" rating={4.9} />
    </div>
  ),
};
