import {
  heart_add_default
} from "../chunk-P5FFBOYA.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/heart-add.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(heart_add_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "heart-add", loadAnimation, ...props });
}
export {
  IconEntry as default
};
