import {
  timer_pause_default
} from "../chunk-NUUWHEI3.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/timer-pause.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(timer_pause_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "timer-pause", loadAnimation, ...props });
}
export {
  IconEntry as default
};
