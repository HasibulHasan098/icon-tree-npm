import {
  heart_tick_default
} from "../chunk-U5QRBIFS.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/heart-tick.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(heart_tick_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "heart-tick", loadAnimation, ...props });
}
export {
  IconEntry as default
};
