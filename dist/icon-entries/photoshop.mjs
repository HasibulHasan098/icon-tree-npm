import {
  photoshop_default
} from "../chunk-WLP55EOC.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/photoshop.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(photoshop_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "photoshop", loadAnimation, ...props });
}
export {
  IconEntry as default
};
