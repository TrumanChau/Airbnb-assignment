import figma from "@figma/code-connect";
import { Card } from "./Card";

figma.connect(Card, "https://www.figma.com/design/w3qN4x9T49Vq6CsKEt1Dq6/testing-Airbnb-UI-Kit--Community---Copy-?node-id=238-2378", {
  props: {
    type: figma.enum("Card type", {
      "Default Card": "default",
      "Sleep Card": "sleep",
      "Reservation Card": "reservation",
      "Reservation Confirmation Card": "confirmation",
      "Discount Card": "discount",
      "Map Card": "map",
    }),
    favorite: figma.boolean("Favorite"),
  },
  example: ({ type, favorite }) => (
    <Card type={type} favorite={favorite} title="Groveland, California" price="$289" rating={4.91} />
  ),
});
