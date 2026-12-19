"use client";

// ui/index.tsx
import { useState, useLayoutEffect, useEffect, useRef, useId } from "react";
import * as A from "@radix-ui/react-accordion";
import * as D from "@radix-ui/react-dialog";
import * as S from "@radix-ui/react-switch";
import * as T from "@radix-ui/react-tabs";

// ui/icons.json
var icons_default = {
  plus: "M5 12h14M12 5v14",
  minus: "M5 12h14",
  close: "M6 6l12 12M6 18 18 6",
  check: "m4 12 5 5L20 6",
  "chevron-down": "m6 9 6 6 6-6",
  "chevron-left": "m15 6-6 6 6 6",
  "chevron-right": "m9 6 6 6-6 6",
  expand: "M14 4h6v6M4 14v6h6M20 4l-6 6M4 20l6-6",
  menu: "M3 6h18M3 12h18M3 18h18",
  copy: "M10 8h9a2 2 0 012 2v9a2 2 0 01-2 2h-9a2 2 0 01-2-2v-9a2 2 0 012-2zM4 16a2 2 0 01-1-2V5a2 2 0 012-2h9a2 2 0 012 1.5",
  code: "m6 7-5 5 5 5M18 7l5 5-5 5M14 4l-4 16",
  download: "M12 3v12m-5-5 5 5 5-5M3.5 15v3a2 2 0 002 2h13a2 2 0 002-2v-3",
  focus: "M4 9V5a1 1 0 011-1h4m6 0h4a1 1 0 011 1v4m0 6v4a1 1 0 01-1 1h-4m-6 0H5a1 1 0 01-1-1v-4M12 10v4m-2-2h4",
  grid: "M4 3h5l1 1v5l-1 1H4L3 9V4zM15 3h5l1 1v5l-1 1h-5l-1-1V4zM4 14h5l1 1v5l-1 1H4l-1-1v-5zM15 14h5l1 1v5l-1 1h-5l-1-1v-5z",
  layers: "m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5",
  home: "m3 10 9-7 9 7v9a2 2 0 01-2 2h-4v-7H9v7H5a2 2 0 01-2-2z",
  folder: "M2 6a2 2 0 012-2h5l3 3h8a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2z",
  star: "m12 2 3 6.5L22 10l-5 5 1 7-6-3.5L6 22l1-7-5-5 7-1.5z",
  sparkle: "M12 1q0 10 10 11-10 1-10 11Q11 13 2 12 12 11 12 1Z",
  message: "M7 19H5a3 3 0 01-3-3V6a3 3 0 013-3h14a3 3 0 013 3v10a3 3 0 01-3 3h-7l-5 3zM7 9h10M7 13h6",
  send: "M12 20V4m-7 7 7-7 7 7",
  mail: "M4 5h16a2 2 0 012 2v11a2 2 0 01-2 2H4a2 2 0 01-2-2V7a2 2 0 012-2zM3 6l9 7 9-7",
  heart: "M12 21C9 18 2 14 2 8a5 5 0 0110 0 5 5 0 0110 0c0 6-7 10-10 13Z",
  moon: "M20.7 14A9 9 0 0110 3.3 9 9 0 1020.7 14Z",
  sun: "M17 12a5 5 0 11-10 0 5 5 0 1110 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5",
  "sound-off": "M3 9h4l5-4v14l-5-4H3zM16 10l5 5m-5 0 5-5",
  sound: "M2 9h4l5-4v14l-5-4H2zM15 9a4 4 0 010 6m3-9a8 8 0 010 12",
  wave: "M2 11v2m4-6v10m4-14v18m4-13v8m4-10v12m4-7v2",
  play: "M6 4v16l14-8z",
  pause: "M7 5v14M17 5v14",
  reset: "M3 10a9 9 0 119 11 9 9 0 01-8-5M3 4v6h6",
  search: "M17 10a7 7 0 11-14 0 7 7 0 0114 0zm-2 5 6 6",
  timer: "M20 13a8 8 0 11-16 0 8 8 0 0116 0ZM10 2h4m-2 7v4l3 2m3-8 2-2",
  calendar: "M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2ZM7 3v4m10-4v4M3 10h18m-14 5h2m3 0h2",
  user: "M16 7a4 4 0 11-8 0 4 4 0 018 0ZM4 21a8 7 0 0116 0z",
  computer: "M4 4h16a2 2 0 012 2v10H2V6a2 2 0 012-2zM12 16v4m-4 0h8",
  phone: "M8 2h8a2 2 0 012 2v16a2 2 0 01-2 2H8a2 2 0 01-2-2V4a2 2 0 012-2zm3 17h2",
  sliders: "M3 7h3m4 0h11m-18 10h11m4 0h3M10 7a2 2 0 11-4 0 2 2 0 014 0Zm8 10a2 2 0 11-4 0 2 2 0 014 0Z",
  book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14",
  pin: "M8 3h8l-1 7 4 4v1H5v-1l4-4zM12 15v7",
  strength: "M2 10v4m3-8v12m3-9v6m8-6v6m3-9v12m3-8v4M8 12h8",
  progress: "M4 20v-6m5 6V9m6 11v-8m5 8V4",
  alert: "M12 8v5m0 3v.2M21 12a9 9 0 11-18 0 9 9 0 0118 0Z",
  lock: "M7 10V7a5 5 0 0110 0v3M6 10h12a2 2 0 012 2v7a2 2 0 01-2 2H6a2 2 0 01-2-2v-7a2 2 0 012-2Zm6 4v3"
};

// ui/index.tsx
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
function Icon({ name, size = 20, ...props }) {
  return /* @__PURE__ */ jsx(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      ...props,
      children: /* @__PURE__ */ jsx("path", { d: icons_default[name] })
    }
  );
}
function Button({ variant = "solid", size = "md", busy = false, className = "", disabled, type = "button", children, ...rest }) {
  return /* @__PURE__ */ jsxs(
    "button",
    {
      type,
      ...rest,
      "aria-busy": busy || void 0,
      disabled: disabled || busy,
      className: "tb-btn tb-" + variant + " tb-" + size + " " + className,
      children: [
        busy && /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: "tb-spinner" }),
        children
      ]
    }
  );
}
function IconButton({ icon, label, variant = "quiet", ...props }) {
  return /* @__PURE__ */ jsx(Button, { "aria-label": label, title: props.title ?? label, variant, ...props, className: "tb-icon-button " + (props.className || ""), children: /* @__PURE__ */ jsx("span", { className: "tb-symbol", children: /* @__PURE__ */ jsx(Icon, { name: icon }) }, icon) });
}
function Badge({ tone = "neutral", children }) {
  return /* @__PURE__ */ jsx("span", { className: "tb-badge tb-tone-" + tone, children });
}
function Card({ className = "", ...rest }) {
  return /* @__PURE__ */ jsx("div", { className: "tb-card " + className, ...rest });
}
function Field({ label, hint, error, id, className = "", ...props }) {
  const auto = useId(), key = id || auto;
  return /* @__PURE__ */ jsxs("div", { className: "tb-field " + className, children: [
    /* @__PURE__ */ jsx("label", { htmlFor: key, children: label }),
    /* @__PURE__ */ jsx("input", { ...props, className: "tb-input", id: key, "aria-invalid": !!error, "aria-describedby": error || hint ? key + "-msg" : void 0 }),
    (error || hint) && /* @__PURE__ */ jsx("span", { id: key + "-msg", role: error ? "alert" : void 0, children: error || hint })
  ] });
}
function Select({ label, children, id, className = "", ...rest }) {
  const auto = useId();
  return /* @__PURE__ */ jsxs("div", { className: "tb-field " + className, children: [
    /* @__PURE__ */ jsx("label", { htmlFor: id || auto, children: label }),
    /* @__PURE__ */ jsxs("div", { className: "tb-select", children: [
      /* @__PURE__ */ jsx("select", { ...rest, id: id || auto, className: "tb-input", children }),
      /* @__PURE__ */ jsx(Icon, { name: "chevron-down", size: 16 })
    ] })
  ] });
}
function Switch({ label, hint, id, ...props }) {
  const auto = useId(), key = id || auto;
  return /* @__PURE__ */ jsxs("div", { className: "tb-switch-row", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("label", { htmlFor: key, children: label }),
      hint && /* @__PURE__ */ jsx("div", { id: key + "-hint", children: hint })
    ] }),
    /* @__PURE__ */ jsx(S.Root, { id: key, "aria-describedby": hint ? key + "-hint" : void 0, ...props, className: "tb-switch " + (props.className || ""), children: /* @__PURE__ */ jsx(S.Thumb, {}) })
  ] });
}
function Checkbox({ label, ...rest }) {
  return /* @__PURE__ */ jsxs("label", { className: "tb-check", children: [
    /* @__PURE__ */ jsx("input", { type: "checkbox", ...rest }),
    /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Icon, { name: "check", size: 15 }) }),
    label
  ] });
}
function Progress({ label, value, max = 100 }) {
  const limit = Math.max(max, 1), completed = Math.min(limit, Math.max(value, 0));
  return /* @__PURE__ */ jsxs("label", { className: "tb-progress", children: [
    /* @__PURE__ */ jsxs("span", { children: [
      label,
      " ",
      /* @__PURE__ */ jsxs("span", { children: [
        completed,
        " / ",
        limit
      ] })
    ] }),
    /* @__PURE__ */ jsx("progress", { className: "tb-sr", "aria-label": label, value: completed, max: limit }),
    /* @__PURE__ */ jsx("span", { className: "tb-track", "aria-hidden": "true", children: /* @__PURE__ */ jsx("i", { style: { transform: "scaleX(" + completed / limit + ")" } }) })
  ] });
}
function Notice({ tone = "blue", title, children }) {
  return /* @__PURE__ */ jsxs("div", { role: tone === "negative" ? "alert" : "status", className: "tb-notice tb-tone-" + tone, children: [
    /* @__PURE__ */ jsx(Icon, { name: tone === "positive" ? "check" : "alert" }),
    /* @__PURE__ */ jsxs("div", { children: [
      title,
      children && /* @__PURE__ */ jsx("div", { children })
    ] })
  ] });
}
function Accordion({ items, defaultOpen }) {
  const [open, select] = useState(defaultOpen ?? "");
  return /* @__PURE__ */ jsx(
    A.Root,
    {
      className: "tb-accordion",
      type: "single",
      collapsible: true,
      value: open,
      onValueChange: select,
      onPointerDownCapture: mouseInput,
      onKeyDownCapture: keyInput,
      children: items.map(({ id, title, content }) => /* @__PURE__ */ jsxs(A.Item, { value: id, children: [
        /* @__PURE__ */ jsx(A.Header, { className: "tb-question", children: /* @__PURE__ */ jsxs(A.Trigger, { children: [
          title,
          /* @__PURE__ */ jsx("span", { "aria-hidden": "true" })
        ] }) }),
        /* @__PURE__ */ jsx(A.Content, { forceMount: true, inert: id !== open, "aria-hidden": id !== open, children: /* @__PURE__ */ jsx("div", { className: "tb-fold", children: /* @__PURE__ */ jsx("div", { children: content }) }) })
      ] }, id))
    }
  );
}
function keyInput(e) {
  e.currentTarget.dataset.input = "key";
}
function mouseInput(e) {
  e.currentTarget.dataset.input = "pointer";
}
function useIndicator(selected, selector) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const bar = root.querySelector(".tb-indicator");
    const item = root.querySelector(selector);
    if (!bar || !item) {
      root.removeAttribute("data-ready");
      return;
    }
    const measure = (snap) => {
      const x = item.offsetLeft, y = item.offsetTop, w = item.offsetWidth, h = item.offsetHeight;
      if (!w || !h) return;
      if (snap) bar.style.transition = "none";
      const right = root.scrollWidth - x - w, bottom = root.scrollHeight - y - h;
      bar.style.clipPath = "inset(" + y + "px " + right + "px " + bottom + "px " + x + "px round " + (root.classList.contains("tb-nav") ? 12 : 30) + "px)";
      if (snap) {
        void bar.offsetWidth;
        bar.style.transition = "";
      }
      root.dataset.ready = "true";
    };
    measure(!root.hasAttribute("data-ready"));
    if (typeof ResizeObserver === "undefined") return;
    let first = true;
    const ro = new ResizeObserver(() => {
      if (first) {
        first = false;
        return;
      }
      measure(true);
    });
    ro.observe(root);
    root.querySelectorAll("[data-option]").forEach((node) => ro.observe(node));
    return () => ro.disconnect();
  }, [selected, selector]);
  return ref;
}
function Tabs({ items, label, value, defaultValue, onChange }) {
  const [local, set] = useState(defaultValue ?? items[0]?.id);
  const active = value ?? local;
  const ref = useIndicator(active, "[role=tab][aria-selected=true]");
  const render = (i) => /* @__PURE__ */ jsxs(Fragment, { children: [
    i.icon && /* @__PURE__ */ jsx(Icon, { name: i.icon, size: 17 }),
    i.label
  ] });
  return /* @__PURE__ */ jsxs(T.Root, { className: "tb-tabs", value: active, onValueChange: (v) => {
    set(v);
    onChange?.(v);
  }, children: [
    /* @__PURE__ */ jsx("div", { className: "tb-tab-scroll", children: /* @__PURE__ */ jsxs(T.List, { ref, "aria-label": label, onPointerDownCapture: mouseInput, onKeyDownCapture: keyInput, children: [
      items.map((i) => /* @__PURE__ */ jsx(T.Trigger, { value: i.id, "data-option": "", children: render(i) }, i.id)),
      /* @__PURE__ */ jsx("span", { className: "tb-indicator", "aria-hidden": "true", children: items.map((i) => /* @__PURE__ */ jsx("span", { children: render(i) }, i.id)) })
    ] }) }),
    items.map((i) => /* @__PURE__ */ jsx(T.Content, { value: i.id, children: i.content }, i.id))
  ] });
}
function Navigation({ items, current, vertical = false, label = "Main", onNavigate }) {
  const ref = useIndicator(current, "[aria-current=page]");
  return /* @__PURE__ */ jsxs(
    "nav",
    {
      ref,
      "aria-label": label,
      className: "tb-nav" + (vertical ? " tb-vertical" : ""),
      onKeyDownCapture: keyInput,
      onPointerDownCapture: mouseInput,
      children: [
        /* @__PURE__ */ jsx("i", { className: "tb-indicator", "aria-hidden": "true" }),
        items.map((i) => {
          const inner = /* @__PURE__ */ jsxs(Fragment, { children: [
            i.icon && /* @__PURE__ */ jsx(Icon, { name: i.icon, size: 19 }),
            i.label
          ] });
          const active = i.id === current ? "page" : void 0;
          return i.href ? /* @__PURE__ */ jsx("a", { "data-option": "", href: i.href, "aria-current": active, onClick: () => onNavigate?.(i.id), children: inner }, i.id) : /* @__PURE__ */ jsx("button", { type: "button", "data-option": "", "aria-current": active, onClick: () => onNavigate?.(i.id), children: inner }, i.id);
        })
      ]
    }
  );
}
function Dialog({ title, description, trigger, children, open, onOpenChange, className = "", container }) {
  const source = useRef(null);
  const [instant, setInstant] = useState(false);
  return /* @__PURE__ */ jsxs(D.Root, { open, onOpenChange, children: [
    trigger && /* @__PURE__ */ jsx(D.Trigger, { asChild: true, onPointerDown: () => setInstant(false), onKeyDown: () => setInstant(true), children: trigger }),
    /* @__PURE__ */ jsxs(D.Portal, { container, children: [
      /* @__PURE__ */ jsx(D.Overlay, { className: "tb-overlay", "data-instant": instant || void 0 }),
      /* @__PURE__ */ jsxs(
        D.Content,
        {
          "data-instant": instant || void 0,
          onEscapeKeyDown: () => setInstant(true),
          onKeyDownCapture: (e) => {
            if (e.key === "Enter" || e.key === " ") setInstant(true);
          },
          onPointerDownCapture: () => setInstant(false),
          className: "tb-dialog " + className,
          ...!description ? { "aria-describedby": void 0 } : {},
          onOpenAutoFocus: () => {
            source.current = document.activeElement;
          },
          onCloseAutoFocus: (e) => {
            if (!trigger && source.current?.isConnected) {
              e.preventDefault();
              source.current.focus();
            }
          },
          children: [
            /* @__PURE__ */ jsxs("div", { className: "tb-dialog-top", children: [
              /* @__PURE__ */ jsx(D.Title, { children: title }),
              /* @__PURE__ */ jsx(D.Close, { asChild: true, children: /* @__PURE__ */ jsx(IconButton, { label: "Close dialog", icon: "close" }) })
            ] }),
            description && /* @__PURE__ */ jsx(D.Description, { children: description }),
            children
          ]
        }
      )
    ] })
  ] });
}
function Chat({ name, greeting, welcome, avatar, reply, suggestions = [], placeholder = "Write a message\u2026", onCue }) {
  const [draft, setDraft] = useState(""), [pending, setPending] = useState(false), [error, setError] = useState(false);
  const [messages, setMessages] = useState([{ role: "assistant", text: greeting }]);
  const list = useRef(null), input = useRef(null), request = useRef(null);
  useEffect(() => () => request.current?.abort(), []);
  useLayoutEffect(() => {
    if (list.current) list.current.scrollTop = list.current.scrollHeight;
  }, [pending, messages, error]);
  async function send(text) {
    text = text.trim();
    if (!text || request.current) return;
    const ctl = new AbortController();
    request.current = ctl;
    const next = [...messages, { role: "user", text }];
    setDraft("");
    setError(false);
    setMessages(next);
    setPending(true);
    onCue?.("send");
    if (!matchMedia("(pointer:coarse)").matches) input.current?.focus({ preventScroll: true });
    try {
      const response = await reply(next, ctl.signal);
      if (!response.trim()) throw Error("Empty reply");
      if (!ctl.signal.aborted) {
        setMessages([...next, { role: "assistant", text: response }]);
        onCue?.("reply");
      }
    } catch {
      if (!ctl.signal.aborted) {
        setError(true);
        setDraft(text);
        setMessages(messages);
      }
    } finally {
      request.current = null;
      if (!ctl.signal.aborted) setPending(false);
    }
  }
  return /* @__PURE__ */ jsxs("div", { className: "tb-chat", children: [
    /* @__PURE__ */ jsxs("div", { ref: list, className: "tb-log", role: "log", "aria-label": "Chat with " + name, "aria-live": "polite", children: [
      welcome && messages.length === 1 ? welcome : messages.map((m, i) => /* @__PURE__ */ jsxs("div", { className: "tb-message tb-" + m.role, "data-first": i === 0 || void 0, children: [
        m.role === "assistant" && avatar,
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { className: "tb-sr", children: m.role === "assistant" ? name : "You" }),
          m.text
        ] })
      ] }, i)),
      pending && /* @__PURE__ */ jsxs("div", { className: "tb-message tb-assistant", children: [
        avatar,
        /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("span", { className: "tb-typing", "aria-label": "Replying", role: "status", children: [
          /* @__PURE__ */ jsx("i", {}),
          /* @__PURE__ */ jsx("i", {}),
          /* @__PURE__ */ jsx("i", {})
        ] }) })
      ] })
    ] }),
    error && /* @__PURE__ */ jsx(Notice, { tone: "negative", title: "Couldn\u2019t send. Try again." }),
    messages.length === 1 && suggestions.length > 0 && /* @__PURE__ */ jsx("div", { className: "tb-prompts", children: suggestions.map((q) => /* @__PURE__ */ jsx(Button, { size: "sm", variant: "outline", onClick: () => send(q), children: q }, q)) }),
    /* @__PURE__ */ jsxs("form", { onSubmit: (e) => {
      e.preventDefault();
      send(draft);
    }, className: "tb-composer", children: [
      /* @__PURE__ */ jsx(
        "textarea",
        {
          rows: 1,
          maxLength: 2e3,
          ref: input,
          readOnly: pending,
          placeholder,
          "aria-label": "Message",
          value: draft,
          onChange: (e) => setDraft(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              send(draft);
            }
          }
        }
      ),
      /* @__PURE__ */ jsx(IconButton, { icon: "send", variant: "solid", label: "Send message", type: "submit", disabled: !draft.trim() || pending })
    ] })
  ] });
}
export {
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
  Tabs,
  icons_default as iconPaths
};
