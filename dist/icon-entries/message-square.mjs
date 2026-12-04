import {
  message_square_default
} from "../chunk-I4PBB5SE.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/message-square.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(message_square_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "message-square", loadAnimation, ...props });
}
export {
  IconEntry as default
};
