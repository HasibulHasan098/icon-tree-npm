import {
  buildings_default
} from "../../chunk-B56SEX4A.mjs";
import {
  IconRenderer
} from "../../chunk-T6KG3RXQ.mjs";

// src/icon-entries/duotone/buildings.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(buildings_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "duotone/buildings", loadAnimation, ...props });
}
export {
  IconEntry as default
};
