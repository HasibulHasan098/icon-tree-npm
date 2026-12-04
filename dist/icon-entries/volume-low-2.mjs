import {
  volume_low_2_default
} from "../chunk-KBL226KF.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/volume-low-2.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(volume_low_2_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "volume-low-2", loadAnimation, ...props });
}
export {
  IconEntry as default
};
