import {
  omega_square_default
} from "../chunk-A4NL32JW.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/omega-square.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(omega_square_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "omega-square", loadAnimation, ...props });
}
export {
  IconEntry as default
};
