import {
  level_default
} from "../chunk-PCEI7QMZ.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/level.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(level_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "level", loadAnimation, ...props });
}
export {
  IconEntry as default
};
