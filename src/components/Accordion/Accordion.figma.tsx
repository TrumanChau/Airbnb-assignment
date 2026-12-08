import figma from "@figma/code-connect";
import { Accordion } from "./Accordion";

figma.connect(Accordion, "https://www.figma.com/design/w3qN4x9T49Vq6CsKEt1Dq6/testing-Airbnb-UI-Kit--Community---Copy-?node-id=208-3237", {
  props: {},
  example: () => (
    <Accordion
      items={[
        { id: "1", title: "What is AirCover?", content: "AirCover is comprehensive protection included for free with every booking." },
        { id: "2", title: "How do I contact support?", content: "You can contact support through the Help Center." },
      ]}
    />
  ),
});
