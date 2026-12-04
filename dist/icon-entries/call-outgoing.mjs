import {
  call_outgoing_default
} from "../chunk-JBU5AATF.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/call-outgoing.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(call_outgoing_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "call-outgoing", loadAnimation, ...props });
}
export {
  IconEntry as default
};
