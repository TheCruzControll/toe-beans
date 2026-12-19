"use client";

// examples/AskYuzu.tsx
import { useState } from "react";
import { Card, Chat, IconButton, Icon } from "toe-beans-ui";
import { jsx, jsxs } from "react/jsx-runtime";
var sample = async (messages, signal) => {
  await new Promise((resolve) => setTimeout(resolve, 730));
  if (signal.aborted) throw new Error("Canceled");
  const q = messages.at(-1).text.toLowerCase();
  if (/boh|cat|yuzu|sock|pet/.test(q))
    return "I\u2019m Yuzu, the tabby in white socks. Boh Boh is the flame point Siamese. We share the spotlight on Niko\u2019s site.";
  if (/project|boris|coach|build|gym|game|made/.test(q))
    return "Niko\u2019s building Performance Coach, an AI training app, and Boris, a card collecting game featuring League of Legends champions.";
  if (/experience|career|work|postman|job|meta|blend|niko/.test(q))
    return "Niko works on identity and access management at Postman. Before that, he worked on advertiser metrics at Meta and home insurance at Blend.";
  if (/design|brand|paw|toe|bean/.test(q))
    return "The paw is called Toe Beans. Niko paired it with Lora for big titles, DM Sans for controls and tiny, low-poly versions of us.";
  return "I\u2019ve got a few stories here. Try asking about Niko\u2019s work, his projects, or the two cats on his site.";
};
function AskYuzu({ reply = sample, onCue }) {
  const [thread, reset] = useState(0);
  return /* @__PURE__ */ jsxs(Card, { className: "demo-box demo-chat", children: [
    /* @__PURE__ */ jsxs("div", { className: "demo-head", children: [
      /* @__PURE__ */ jsxs("div", { className: "demo-title", children: [
        /* @__PURE__ */ jsx("span", { className: "demo-avatar", "aria-hidden": "true" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: "Ask Yuzu" }),
          /* @__PURE__ */ jsx("small", { children: reply === sample ? "Sample replies" : "Niko\u2019s assistant" })
        ] })
      ] }),
      /* @__PURE__ */ jsx(IconButton, { icon: "reset", label: "New conversation", onClick: () => reset((n) => n + 1) })
    ] }),
    /* @__PURE__ */ jsx(
      Chat,
      {
        name: "Yuzu",
        reply,
        onCue,
        greeting: "Hi, I\u2019m Yuzu. What would you like to know about Niko?",
        welcome: /* @__PURE__ */ jsxs("div", { className: "demo-hello", children: [
          /* @__PURE__ */ jsxs("div", { "aria-hidden": "true", children: [
            /* @__PURE__ */ jsx(Icon, { name: "sparkle", size: 14 }),
            /* @__PURE__ */ jsx(Icon, { name: "sparkle", size: 9 })
          ] }),
          /* @__PURE__ */ jsx("h4", { children: "Hi, I\u2019m Yuzu." }),
          /* @__PURE__ */ jsx("p", { children: "What would you like to know about Niko?" })
        ] }),
        suggestions: ["His work", "His projects", "Meet the cats"],
        placeholder: "Ask Yuzu anything\u2026"
      },
      thread
    )
  ] });
}
export {
  AskYuzu as default
};
