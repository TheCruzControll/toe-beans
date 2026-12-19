"use client";

// examples/Controls.tsx
import { useState } from "react";
import {
  Accordion,
  Badge,
  Button,
  Card,
  Chat,
  Checkbox,
  Dialog,
  Field,
  Icon,
  IconButton,
  Navigation,
  Notice,
  Progress,
  Select,
  Switch,
  Tabs
} from "toe-beans-ui";
import { jsx, jsxs } from "react/jsx-runtime";
function Actions() {
  const [busy, save] = useState(false);
  const [saved, done] = useState(false);
  function submit() {
    save(true);
    setTimeout(() => {
      save(false);
      done(true);
    }, 850);
  }
  return /* @__PURE__ */ jsxs("div", { className: "demo-actions", children: [
    /* @__PURE__ */ jsxs(Button, { style: { minWidth: "9.5rem" }, busy, onClick: submit, disabled: saved, children: [
      saved && /* @__PURE__ */ jsx(Icon, { name: "check" }),
      busy ? "Saving\u2026" : saved ? "Saved" : "Save changes"
    ] }),
    /* @__PURE__ */ jsx(Button, { variant: "outline", disabled: busy, onClick: () => done(false), children: "Reset" }),
    /* @__PURE__ */ jsx(Button, { variant: "quiet", disabled: true, children: "Unavailable" })
  ] });
}
function Bookmark() {
  const [saved, toggle] = useState(false);
  return /* @__PURE__ */ jsxs("div", { className: "demo-actions", children: [
    /* @__PURE__ */ jsx(
      IconButton,
      {
        label: saved ? "Remove from favorites" : "Add to favorites",
        "aria-pressed": saved,
        icon: "heart",
        variant: saved ? "solid" : "outline",
        onClick: () => toggle(!saved)
      }
    ),
    /* @__PURE__ */ jsx("span", { role: "status", children: saved ? "Added to favorites" : "Add to favorites" })
  ] });
}
function Contact() {
  const [name, edit] = useState("");
  return /* @__PURE__ */ jsx(
    Field,
    {
      label: "Display name",
      placeholder: "Niko Cruz",
      hint: "Use up to 20 characters.",
      value: name,
      error: name.length > 20 ? "Remove " + (name.length - 20) + " characters." : void 0,
      onChange: (e) => edit(e.target.value)
    }
  );
}
function Choices() {
  const [unit, set] = useState("lb");
  return /* @__PURE__ */ jsxs(Select, { label: "Default weight unit", value: unit, onChange: (e) => set(e.target.value), children: [
    /* @__PURE__ */ jsx("option", { value: "lb", children: "Pounds (lb)" }),
    /* @__PURE__ */ jsx("option", { value: "kg", children: "Kilograms (kg)" })
  ] });
}
function Settings() {
  return /* @__PURE__ */ jsx(Switch, { label: "Rest timer", hint: "Start a timer after each set.", defaultChecked: true });
}
function Todo() {
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx(Checkbox, { label: "Warm up", defaultChecked: true }),
    /* @__PURE__ */ jsx(Checkbox, { label: "Log first set" }),
    /* @__PURE__ */ jsx(Checkbox, { label: "Start rest timer" })
  ] });
}
function Status() {
  return /* @__PURE__ */ jsxs("div", { className: "demo-actions", children: [
    /* @__PURE__ */ jsx(Badge, { children: "Draft" }),
    /* @__PURE__ */ jsx(Badge, { tone: "blue", children: "In progress" }),
    /* @__PURE__ */ jsx(Badge, { tone: "positive", children: "Saved" }),
    /* @__PURE__ */ jsx(Badge, { tone: "caution", children: "Pending" }),
    /* @__PURE__ */ jsx(Badge, { tone: "negative", children: "Failed" })
  ] });
}
function Meter() {
  const [sets, set] = useState(2);
  return /* @__PURE__ */ jsxs("div", { className: "demo-stack", children: [
    /* @__PURE__ */ jsx(Progress, { label: "Working sets", value: sets, max: 4 }),
    /* @__PURE__ */ jsxs("div", { className: "demo-actions", children: [
      /* @__PURE__ */ jsx(Button, { disabled: sets === 4, onClick: () => set(sets + 1), children: "Log set" }),
      /* @__PURE__ */ jsx(Button, { variant: "outline", disabled: !sets, onClick: () => set(sets - 1), children: "Undo" })
    ] })
  ] });
}
function Recovery() {
  const [saved, save] = useState(false);
  return /* @__PURE__ */ jsxs("div", { className: "demo-stack", children: [
    saved ? /* @__PURE__ */ jsx(Notice, { tone: "positive", title: "Draft saved." }) : /* @__PURE__ */ jsx(Notice, { tone: "negative", title: "Couldn\u2019t save the draft.", children: "Your changes are still here." }),
    /* @__PURE__ */ jsx(Button, { variant: "outline", onClick: () => save(!saved), children: saved ? "Replay error" : "Try again" })
  ] });
}
function Summary() {
  return /* @__PURE__ */ jsxs(Card, { className: "demo-stack", children: [
    /* @__PURE__ */ jsx(Badge, { tone: "positive", children: "Complete" }),
    /* @__PURE__ */ jsx("div", { className: "tb-subheading", children: "Saturday strength" }),
    /* @__PURE__ */ jsx(Progress, { label: "Exercises", value: 5, max: 5 })
  ] });
}
function Views() {
  return /* @__PURE__ */ jsx(Tabs, { label: "Training days", items: [
    { id: "today", label: "Today", content: "Upper body \xB7 4 exercises" },
    { id: "next", label: "Tomorrow", content: "Muay Thai \xB7 Pad work" },
    { id: "later", label: "Friday", content: "Rest day" }
  ] });
}
function Details() {
  return /* @__PURE__ */ jsx(Accordion, { defaultOpen: "work", items: [
    { id: "work", title: "What do you work on?", content: "I work on identity and access management at Postman." },
    { id: "projects", title: "What are you building?", content: "An AI training app and a card collecting game." },
    { id: "cats", title: "Who are the cats?", content: "Yuzu is the tabby in white socks. Boh Boh is the flame point Siamese." }
  ] });
}
function Menu() {
  const [current, go] = useState("home");
  return /* @__PURE__ */ jsxs("div", { className: "demo-stack", children: [
    /* @__PURE__ */ jsx(Navigation, { current, onNavigate: go, items: [
      { id: "home", label: "Home", icon: "home" },
      { id: "saved", label: "Saved", icon: "star" },
      { id: "profile", label: "Profile", icon: "user" }
    ] }),
    /* @__PURE__ */ jsx("div", { "aria-live": "polite", children: current === "home" ? "All projects" : current === "saved" ? "Your starred projects" : "Your profile" })
  ] });
}
function Edit() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Saturday strength");
  return /* @__PURE__ */ jsx(
    Dialog,
    {
      title: "Rename workout",
      description: "Give this session a name you\u2019ll recognize.",
      open,
      onOpenChange: setOpen,
      trigger: /* @__PURE__ */ jsxs(Button, { variant: "ink", children: [
        /* @__PURE__ */ jsx(Icon, { name: "sliders" }),
        "Rename workout"
      ] }),
      children: /* @__PURE__ */ jsxs("form", { className: "demo-stack", onSubmit: (e) => {
        e.preventDefault();
        setName(String(new FormData(e.currentTarget).get("name")));
        setOpen(false);
      }, children: [
        /* @__PURE__ */ jsx(Field, { name: "name", label: "Workout name", defaultValue: name, required: true, maxLength: 60 }),
        /* @__PURE__ */ jsx(Button, { type: "submit", children: "Save changes" })
      ] })
    }
  );
}
function Conversation() {
  return /* @__PURE__ */ jsx("div", { style: { height: 360, display: "flex" }, children: /* @__PURE__ */ jsx(
    Chat,
    {
      name: "Yuzu",
      greeting: "Ask me about the cats.",
      suggestions: ["Who is Boh Boh?", "Who is Yuzu?"],
      reply: async (messages) => {
        await new Promise((resolve) => setTimeout(resolve, 600));
        const q = messages.at(-1).text;
        return /boh/i.test(q) ? "Boh Boh is a flame point Siamese." : /yuzu/i.test(q) ? "I\u2019m Yuzu, the tabby in white socks." : "Try asking about Yuzu or Boh Boh.";
      }
    }
  ) });
}
function Symbols() {
  return /* @__PURE__ */ jsxs("div", { className: "demo-actions", children: [
    /* @__PURE__ */ jsx(Icon, { name: "heart" }),
    /* @__PURE__ */ jsx(Icon, { name: "star" }),
    /* @__PURE__ */ jsx(Icon, { name: "timer" }),
    /* @__PURE__ */ jsx(Icon, { name: "message" }),
    /* @__PURE__ */ jsx(Icon, { name: "sound" }),
    /* @__PURE__ */ jsx(Icon, { name: "mail" })
  ] });
}
export {
  Actions,
  Bookmark,
  Choices,
  Contact,
  Conversation,
  Details,
  Edit,
  Menu,
  Meter,
  Recovery,
  Settings,
  Status,
  Summary,
  Symbols,
  Todo,
  Views
};
