import {
  mouse_square_default
} from "../chunk-H7FFGUNB.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/mouse-square.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(mouse_square_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "mouse-square", loadAnimation, ...props });
}
export {
  IconEntry as default
};
