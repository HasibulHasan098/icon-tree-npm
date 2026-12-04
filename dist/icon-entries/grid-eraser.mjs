import {
  grid_eraser_default
} from "../chunk-G26CGEAI.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/grid-eraser.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(grid_eraser_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "grid-eraser", loadAnimation, ...props });
}
export {
  IconEntry as default
};
