import {
  message_tick_default
} from "../chunk-E6MQMSSH.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/message-tick.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(message_tick_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "message-tick", loadAnimation, ...props });
}
export {
  IconEntry as default
};
