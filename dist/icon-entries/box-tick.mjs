import {
  box_tick_default
} from "../chunk-B7VORIMA.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/box-tick.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(box_tick_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "box-tick", loadAnimation, ...props });
}
export {
  IconEntry as default
};
