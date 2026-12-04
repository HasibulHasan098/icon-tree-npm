import {
  blend_default
} from "../chunk-YZCYEC3N.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/blend.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(blend_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "blend", loadAnimation, ...props });
}
export {
  IconEntry as default
};
