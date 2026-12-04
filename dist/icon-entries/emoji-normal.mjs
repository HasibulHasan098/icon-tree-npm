import {
  emoji_normal_default
} from "../chunk-XHXOY5QA.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/emoji-normal.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(emoji_normal_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "emoji-normal", loadAnimation, ...props });
}
export {
  IconEntry as default
};
