import {
  brush_default
} from "../chunk-RIBKKVDT.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/brush.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(brush_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "brush", loadAnimation, ...props });
}
export {
  IconEntry as default
};
