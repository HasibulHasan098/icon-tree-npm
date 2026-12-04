import {
  volume_low_default
} from "../chunk-2M3J7ZQV.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/volume-low.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(volume_low_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "volume-low", loadAnimation, ...props });
}
export {
  IconEntry as default
};
