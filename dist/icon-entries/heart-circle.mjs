import {
  heart_circle_default
} from "../chunk-6E3TAMDE.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/heart-circle.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(heart_circle_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "heart-circle", loadAnimation, ...props });
}
export {
  IconEntry as default
};
