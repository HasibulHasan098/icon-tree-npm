import {
  camera_default
} from "../chunk-JBWKSDB4.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/camera.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(camera_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "camera", loadAnimation, ...props });
}
export {
  IconEntry as default
};
