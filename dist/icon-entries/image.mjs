import {
  image_default
} from "../chunk-IMF5TG3M.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/image.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(image_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "image", loadAnimation, ...props });
}
export {
  IconEntry as default
};
