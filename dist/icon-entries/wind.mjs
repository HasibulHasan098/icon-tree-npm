import {
  wind_default
} from "../chunk-BF2CUAWV.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/wind.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(wind_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "wind", loadAnimation, ...props });
}
export {
  IconEntry as default
};
