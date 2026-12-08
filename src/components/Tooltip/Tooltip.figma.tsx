import figma from "@figma/code-connect";
import { Tooltip } from "./Tooltip";

figma.connect(Tooltip, "https://www.figma.com/design/w3qN4x9T49Vq6CsKEt1Dq6/testing-Airbnb-UI-Kit--Community---Copy-?node-id=235-2931", {
  props: {
    align: figma.enum("State", {
      "Top": "top",
      "Bottom": "bottom",
      "Left": "left",
      "Right": "right",
    }),
    color: figma.enum("Color", {
      "White": "white",
      "Black": "black",
    }),
    title: figma.boolean("Title"),
  },
  example: ({ align, color, title }) => (
    <Tooltip align={align} color={color} label="Get to know Jane better through reviews." title={title ? "About reviews" : undefined}>
      Token rules
    </Tooltip>
  ),
});
