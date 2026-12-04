import {
  bus_default
} from "../chunk-CCDM7AF6.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/bus.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(bus_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "bus", loadAnimation, ...props });
}
export {
  IconEntry as default
};
