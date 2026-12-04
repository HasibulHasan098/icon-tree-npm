import {
  bezier_default
} from "../chunk-52TEYQHH.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/bezier.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(bezier_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "bezier", loadAnimation, ...props });
}
export {
  IconEntry as default
};
