import figma from "@figma/code-connect";
import { MapChip } from "./MapChip";

figma.connect(MapChip, "https://www.figma.com/design/w3qN4x9T49Vq6CsKEt1Dq6/testing-Airbnb-UI-Kit--Community---Copy-?node-id=234-2560", {
  props: {
    state: figma.enum("State", {
      "Default": "default",
      "Hover": "hover",
      "Pressed": "pressed",
      "Selected": "selected",
      "Viewed": "viewed",
      "Favorited": "favorited",
    }),
    selected: figma.boolean("Selected"),
    viewed: figma.boolean("Viewed"),
    favorited: figma.boolean("Favorited"),
  },
  example: ({ selected, viewed, favorited }) => (
    <MapChip price="$99" selected={selected} viewed={viewed} favorited={favorited} />
  ),
});
