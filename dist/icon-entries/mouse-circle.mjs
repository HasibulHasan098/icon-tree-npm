import {
  mouse_circle_default
} from "../chunk-OPPL6HQP.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/mouse-circle.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(mouse_circle_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "mouse-circle", loadAnimation, ...props });
}
export {
  IconEntry as default
};
