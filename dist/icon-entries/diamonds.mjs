import {
  diamonds_default
} from "../chunk-4DUCBLWY.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/diamonds.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(diamonds_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "diamonds", loadAnimation, ...props });
}
export {
  IconEntry as default
};
