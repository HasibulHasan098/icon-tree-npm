import {
  message_text_default
} from "../chunk-4C7D2ED6.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/message-text.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(message_text_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "message-text", loadAnimation, ...props });
}
export {
  IconEntry as default
};
