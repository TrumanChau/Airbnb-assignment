import figma from "@figma/code-connect";
import { PropertyType } from "./PropertyType";

figma.connect(PropertyType, "https://www.figma.com/design/w3qN4x9T49Vq6CsKEt1Dq6/testing-Airbnb-UI-Kit--Community---Copy-?node-id=234-2853", {
  props: {
    state: figma.enum("State", {
      "Default": "default",
      "Hover": "hover",
      "Pressed": "pressed",
      "Focus": "focus",
      "Selected": "selected",
    }),
    selected: figma.boolean("Selected"),
    disabled: figma.boolean("Disabled"),
  },
  example: ({ selected, disabled }) => (
    <PropertyType label="House" selected={selected} disabled={disabled} />
  ),
});
