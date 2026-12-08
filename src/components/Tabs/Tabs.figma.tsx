import figma from "@figma/code-connect";
import { Tabs } from "./Tabs";

figma.connect(Tabs, "https://www.figma.com/design/w3qN4x9T49Vq6CsKEt1Dq6/testing-Airbnb-UI-Kit--Community---Copy-?node-id=229-2214", {
  props: {
    state: figma.enum("State", {
      "Default": "default",
      "Hover": "hover",
      "Pressed": "pressed",
      "Focus": "focus",
    }),
    line: figma.boolean("Line"),
    icon: figma.boolean("Icon"),
  },
  example: ({ state, line, icon }) => (
    <Tabs
      items={[
        { id: "1", label: "Tab 1", content: "Content 1" },
        { id: "2", label: "Tab 2", content: "Content 2" },
      ]}
    />
  ),
});
