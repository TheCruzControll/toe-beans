"use client";

// examples/Questions.tsx
import { Card, Accordion } from "toe-beans-ui";
import { jsx, jsxs } from "react/jsx-runtime";
var items = [
  { id: "name", title: "Why Toe Beans?", content: "It started with a tiny paw for Niko\u2019s browser tab. The pink pads and ginger cuff are a nod to Yuzu and Boh Boh." },
  { id: "type", title: "Which fonts do you use?", content: "Lora for titles, DM Sans for reading and controls, and DM Mono for small labels and numbers." },
  { id: "motion", title: "Can I turn off motion?", content: "Yes. The kit follows your device\u2019s reduced motion setting. You can also pause the objects in the Motion section." },
  { id: "sound", title: "When does it make sound?", content: "Only when you turn on sound or press a key in the sampler. Hover, scrolling and idle moments stay quiet." }
];
function Questions() {
  return /* @__PURE__ */ jsxs(Card, { className: "demo-box demo-questions", children: [
    /* @__PURE__ */ jsx("span", { className: "demo-envelope", "aria-hidden": "true" }),
    /* @__PURE__ */ jsx("h3", { children: "Good to know" }),
    /* @__PURE__ */ jsx(Accordion, { items, defaultOpen: "name" })
  ] });
}
export {
  Questions as default
};
