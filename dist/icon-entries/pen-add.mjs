import {
  pen_add_default
} from "../chunk-CBC3VMVR.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/pen-add.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(pen_add_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "pen-add", loadAnimation, ...props });
}
export {
  IconEntry as default
};
