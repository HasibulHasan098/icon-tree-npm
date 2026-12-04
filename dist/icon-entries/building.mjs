import {
  building_default
} from "../chunk-N4LKJPMS.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/building.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(building_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "building", loadAnimation, ...props });
}
export {
  IconEntry as default
};
