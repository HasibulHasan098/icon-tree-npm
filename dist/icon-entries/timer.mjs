import {
  timer_default
} from "../chunk-7VVRX5BM.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/timer.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(timer_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "timer", loadAnimation, ...props });
}
export {
  IconEntry as default
};
