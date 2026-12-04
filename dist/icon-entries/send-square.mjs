import {
  send_square_default
} from "../chunk-32MG2VAL.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/send-square.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(send_square_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "send-square", loadAnimation, ...props });
}
export {
  IconEntry as default
};
