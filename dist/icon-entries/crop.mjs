import {
  crop_default
} from "../chunk-XEOSABUH.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/crop.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(crop_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "crop", loadAnimation, ...props });
}
export {
  IconEntry as default
};
