import {
  convert_3d_cube_default
} from "../chunk-KD7AUB6N.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/convert-3d-cube.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(convert_3d_cube_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "convert-3d-cube", loadAnimation, ...props });
}
export {
  IconEntry as default
};
