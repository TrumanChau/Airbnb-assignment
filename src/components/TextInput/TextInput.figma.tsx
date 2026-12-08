import figma from "@figma/code-connect";
import { TextInput } from "./TextInput";

figma.connect(TextInput, "https://www.figma.com/design/w3qN4x9T49Vq6CsKEt1Dq6/testing-Airbnb-UI-Kit--Community---Copy-?node-id=208-2159", {
  props: {
    state: figma.enum("State", {
      "Default": "default",
      "Filled": "filled",
      "Hover": "hover",
      "Focus": "focus",
    }),
    status: figma.enum("Status", {
      "Default": "default",
      "Error": "error",
    }),
    label: figma.boolean("Label", {
      true: figma.string("Label text"),
      false: undefined,
    }),
    helperText: figma.boolean("Helper Text", {
      true: figma.string("Helper text"),
      false: undefined,
    }),
    icon: figma.boolean("Icon", {
      true: "calendar",
      false: undefined,
    }),
  },
  example: ({ state, label, helperText, icon }) => (
    <TextInput
      label={label}
      helperText={helperText}
      icon={icon}
    />
  ),
});
