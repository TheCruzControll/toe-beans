"use client";

// examples/Lift.tsx
import { useState } from "react";
import { Card, Button, Progress, Field, Notice, Select, Icon } from "toe-beans-ui";
import { jsx, jsxs } from "react/jsx-runtime";
function Lift({ onDone }) {
  const [sets, log] = useState([]), [last, remember] = useState({ weight: "135", reps: "8", rpe: "7" });
  const completed = sets.length === 3;
  const reps = sets.reduce((total, s) => total + Number(s.reps), 0);
  const volume = sets.reduce((total, s) => total + Number(s.reps) * Number(s.weight), 0);
  return /* @__PURE__ */ jsxs(Card, { className: "demo-box demo-lift", children: [
    /* @__PURE__ */ jsxs("div", { className: "demo-head", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "tb-label", children: "Performance Coach" }),
        /* @__PURE__ */ jsx("h3", { children: "Bench press" })
      ] }),
      /* @__PURE__ */ jsx("span", { className: "demo-dumbbell", "aria-hidden": "true" })
    ] }),
    /* @__PURE__ */ jsx(Progress, { label: "Working sets", value: sets.length, max: 3 }),
    /* @__PURE__ */ jsx("div", { className: "demo-log", "aria-label": "Set history", children: [0, 1, 2].map((i) => {
      const set = sets[i];
      return /* @__PURE__ */ jsxs("div", { "data-logged": !!set, children: [
        /* @__PURE__ */ jsxs("span", { children: [
          /* @__PURE__ */ jsx(Icon, { name: set ? "check" : "minus", size: 15 }),
          "Set ",
          i + 1
        ] }),
        /* @__PURE__ */ jsx("span", { children: set ? set.weight + " lb \xD7 " + set.reps : "\u2014" }),
        /* @__PURE__ */ jsx("span", { children: set ? "RPE " + set.rpe : "\u2014" })
      ] }, i);
    }) }),
    completed ? /* @__PURE__ */ jsx("div", { className: "demo-finished", children: /* @__PURE__ */ jsxs(Notice, { tone: "positive", title: "All three sets logged.", children: [
      reps,
      " reps \xB7 ",
      volume.toLocaleString("en-US"),
      " lb total"
    ] }) }) : /* @__PURE__ */ jsxs("form", { onSubmit: (event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const entry = { weight: String(data.get("weight")), reps: String(data.get("reps")), rpe: String(data.get("rpe")) };
      log([...sets, entry]);
      remember(entry);
      onDone?.();
    }, children: [
      /* @__PURE__ */ jsxs("div", { className: "demo-fields", children: [
        /* @__PURE__ */ jsx(Field, { inputMode: "decimal", name: "weight", label: "Weight (lb)", type: "number", min: 0, max: 9999, step: ".5", defaultValue: last.weight, required: true }),
        /* @__PURE__ */ jsx(Field, { inputMode: "numeric", name: "reps", label: "Reps", type: "number", min: 1, max: 999, defaultValue: last.reps, required: true }),
        /* @__PURE__ */ jsx(Select, { name: "rpe", label: "RPE", defaultValue: last.rpe, children: ["5", "6", "7", "8", "9", "10"].map((v) => /* @__PURE__ */ jsx("option", { children: v }, v)) })
      ] }),
      /* @__PURE__ */ jsxs(Button, { type: "submit", children: [
        /* @__PURE__ */ jsx(Icon, { name: "check", size: 18 }),
        "Log set ",
        sets.length + 1
      ] })
    ] }),
    /* @__PURE__ */ jsx(Button, { variant: "quiet", disabled: !sets.length, onClick: () => {
      remember(sets.at(-1));
      log(sets.slice(0, -1));
    }, children: "Undo last set" })
  ] });
}
export {
  Lift as default
};
