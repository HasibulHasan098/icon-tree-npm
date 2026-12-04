import {
  wing_wing_default
} from "../chunk-UUK2CANO.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/wing-wing.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(wing_wing_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "wing-wing", loadAnimation, ...props });
}
export {
  IconEntry as default
};
