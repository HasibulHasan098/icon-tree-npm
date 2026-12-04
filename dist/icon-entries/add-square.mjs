import {
  add_square_default
} from "../chunk-OSM67V7S.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/add-square.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(add_square_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "add-square", loadAnimation, ...props });
}
export {
  IconEntry as default
};
