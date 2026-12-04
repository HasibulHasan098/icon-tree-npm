import {
  play_circle_default
} from "../chunk-QPDF22WN.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/play-circle.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(play_circle_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "play-circle", loadAnimation, ...props });
}
export {
  IconEntry as default
};
