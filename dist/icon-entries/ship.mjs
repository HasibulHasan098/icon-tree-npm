import {
  ship_default
} from "../chunk-BQMRVITS.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/ship.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(ship_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "ship", loadAnimation, ...props });
}
export {
  IconEntry as default
};
