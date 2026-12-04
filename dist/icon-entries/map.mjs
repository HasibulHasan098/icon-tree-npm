import {
  map_default
} from "../chunk-HDL76FDH.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/map.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(map_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "map", loadAnimation, ...props });
}
export {
  IconEntry as default
};
