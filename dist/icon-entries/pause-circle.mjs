import {
  pause_circle_default
} from "../chunk-CPTNPBG4.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/pause-circle.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(pause_circle_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "pause-circle", loadAnimation, ...props });
}
export {
  IconEntry as default
};
