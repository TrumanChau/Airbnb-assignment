import figma from "@figma/code-connect";
import { Review } from "./Review";

figma.connect(Review, "https://www.figma.com/design/w3qN4x9T49Vq6CsKEt1Dq6/testing-Airbnb-UI-Kit--Community---Copy-?node-id=234-2300", {
  props: {
    type: figma.enum("Review type", {
      "Review": "review",
      "Review Scale": "scale",
    }),
  },
  example: ({ type }) => (
    <Review type={type} name="Hanna" date="January 2023" comment="We had a delightful stay!" />
  ),
});
