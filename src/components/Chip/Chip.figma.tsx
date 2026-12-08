import figma from "@figma/code-connect";
import { Chip } from "./Chip";

figma.connect(Chip, "https://www.figma.com/design/w3qN4x9T49Vq6CsKEt1Dq6/testing-Airbnb-UI-Kit--Community---Copy-?node-id=234-2568", {
  props: {
    state: figma.enum("State", {
      "Default": "default",
      "Hover": "hover",
      "Pressed": "pressed",
      "Focus": "focus",
      "Select": "select",
    }),
    selected: figma.boolean("Selected"),
    disabled: figma.boolean("Disabled"),
  },
  example: ({ selected, disabled }) => (
    <Chip selected={selected} disabled={disabled}>
      Chip
    </Chip>
  ),
});
