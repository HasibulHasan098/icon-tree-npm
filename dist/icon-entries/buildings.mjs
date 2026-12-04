import {
  buildings_default
} from "../chunk-EDXKOHLL.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/buildings.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(buildings_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "buildings", loadAnimation, ...props });
}
export {
  IconEntry as default
};
