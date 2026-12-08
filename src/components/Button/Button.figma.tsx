import figma from "@figma/code-connect";
import { Button } from "./Button";

figma.connect(Button, "https://www.figma.com/design/w3qN4x9T49Vq6CsKEt1Dq6/testing-Airbnb-UI-Kit--Community---Copy-?node-id=238-2153", {
  props: {
    variant: figma.enum("Type", {
      "Primary": "primary",
      "Secondary": "secondary",
      "Tertiary": "tertiary",
      "Link": "link",
    }),
    size: figma.enum("Size", {
      "Large": "l",
      "Medium": "m",
      "Small": "s",
    }),
    loading: figma.boolean("Loading"),
    disabled: figma.boolean("Disabled"),
  },
  example: ({ variant, size, loading, disabled }) => (
    <Button variant={variant} size={size} loading={loading} disabled={disabled}>
      Button
    </Button>
  ),
});
