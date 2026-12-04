import {
  tick_square_default
} from "../chunk-4GH5YS3Z.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/tick-square.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(tick_square_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "tick-square", loadAnimation, ...props });
}
export {
  IconEntry as default
};
