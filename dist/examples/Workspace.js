"use client";

// examples/Workspace.tsx
import { useState } from "react";
import { Navigation, Card, Icon, IconButton, Button } from "toe-beans-ui";
import { jsx, jsxs } from "react/jsx-runtime";
var nav = [
  { id: "home", icon: "home", label: "Home" },
  { id: "projects", icon: "folder", label: "Projects" },
  { id: "saved", icon: "star", label: "Saved" }
];
var files = [
  { title: "Performance Coach", detail: "Training log", icon: "strength", project: true },
  { title: "Boris", detail: "Card collection", icon: "layers", project: true },
  { title: "Ask Yuzu", detail: "Chat prototype", icon: "message", project: true },
  { title: "Voice notes", detail: "Sound sketches", icon: "wave", project: false }
];
function Workspace() {
  const [page, go] = useState("home");
  const [saved, save] = useState(["Boris"]);
  function toggle(title) {
    save((old) => old.includes(title) ? old.filter((v) => v !== title) : [...old, title]);
  }
  const visible = files.filter((file) => page === "saved" ? saved.includes(file.title) : page === "home" || file.project);
  return /* @__PURE__ */ jsxs(Card, { className: "demo-box demo-space", children: [
    /* @__PURE__ */ jsxs("div", { className: "demo-rail", children: [
      /* @__PURE__ */ jsxs("div", { className: "demo-title", children: [
        /* @__PURE__ */ jsx("span", { className: "demo-paw" }),
        "Niko Cruz"
      ] }),
      /* @__PURE__ */ jsx(Navigation, { items: [...nav], current: page, onNavigate: go, vertical: true, label: "Workspace" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "demo-library", children: [
      /* @__PURE__ */ jsx("h3", { children: nav.find((item) => item.id === page)?.label }),
      visible.length === 0 && /* @__PURE__ */ jsxs("div", { className: "demo-empty", children: [
        /* @__PURE__ */ jsxs("div", { "aria-hidden": "true", children: [
          /* @__PURE__ */ jsx(Icon, { name: "star", size: 38 }),
          /* @__PURE__ */ jsx(Icon, { name: "sparkle", size: 12 }),
          /* @__PURE__ */ jsx(Icon, { name: "sparkle", size: 8 })
        ] }),
        /* @__PURE__ */ jsx("p", { role: "status", children: "Star a project to keep it here." }),
        /* @__PURE__ */ jsx(Button, { variant: "outline", size: "sm", onClick: () => go("projects"), children: "Browse projects" })
      ] }),
      visible.map(({ title, detail, icon }) => /* @__PURE__ */ jsxs("div", { className: "demo-file", "data-icon": icon, children: [
        /* @__PURE__ */ jsx(Icon, { name: icon }),
        /* @__PURE__ */ jsxs("div", { children: [
          title,
          /* @__PURE__ */ jsx("small", { children: detail })
        ] }),
        /* @__PURE__ */ jsx(
          IconButton,
          {
            label: (saved.includes(title) ? "Unstar " : "Star ") + title,
            icon: "star",
            "aria-pressed": saved.includes(title),
            onClick: () => toggle(title)
          }
        )
      ] }, title))
    ] })
  ] });
}
export {
  Workspace as default
};
