import {
  call_incoming_default
} from "../chunk-5M44E5ZT.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/call-incoming.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(call_incoming_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "call-incoming", loadAnimation, ...props });
}
export {
  IconEntry as default
};
