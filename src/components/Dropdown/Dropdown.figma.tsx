import figma from "@figma/code-connect";
import { Dropdown } from "./Dropdown";

figma.connect(Dropdown, "https://www.figma.com/design/w3qN4x9T49Vq6CsKEt1Dq6/testing-Airbnb-UI-Kit--Community---Copy-?node-id=233-1865", {
  props: {
    state: figma.enum("State", {
      "Default": "default",
      "Hover": "hover",
      "Focus": "focus",
      "Loading": "loading",
    }),
    label: figma.boolean("Label"),
    icon: figma.boolean("Icon"),
  },
  example: () => (
    <Dropdown
      items={[
        { value: "1", label: "Option 1" },
        { value: "2", label: "Option 2" },
      ]}
    />
  ),
});
