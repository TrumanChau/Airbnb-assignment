import figma from "@figma/code-connect";
import { Textarea } from "./Textarea";

figma.connect(Textarea, "https://www.figma.com/design/w3qN4x9T49Vq6CsKEt1Dq6/testing-Airbnb-UI-Kit--Community---Copy-?node-id=208-2718", {
  props: {
    label: figma.string("Label"),
    placeholder: figma.string("Placeholder"),
    helperText: figma.string("Helper text"),
    invalid: figma.boolean("Invalid"),
    disabled: figma.boolean("Disabled"),
    size: figma.enum("Size", {
      "Sm": "sm",
      "Md": "md",
      "Lg": "lg",
    }),
  },
  example: ({ label, placeholder, helperText, invalid, disabled, size }) => (
    <Textarea
      label={label}
      placeholder={placeholder}
      helperText={helperText}
      invalid={invalid}
      disabled={disabled}
      size={size}
    />
  ),
});
