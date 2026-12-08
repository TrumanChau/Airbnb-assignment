import figma from "@figma/code-connect";
import { PropertyTypeIcon } from "./PropertyTypeIcon";

figma.connect(PropertyTypeIcon, "https://www.figma.com/design/w3qN4x9T49Vq6CsKEt1Dq6/testing-Airbnb-UI-Kit--Community---Copy-?node-id=234-3911", {
  props: {
    type: figma.enum("Type", {
      "house": "house",
      "Apartment": "apartment",
      "Guesthouse": "guesthouse",
      "Hotel": "hotel",
    }),
  },
  example: ({ type }) => (
    <PropertyTypeIcon type={type} />
  ),
});
