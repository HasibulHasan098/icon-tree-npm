import {
  gallery_add_default
} from "../chunk-IF537Q4D.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/gallery-add.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(gallery_add_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "gallery-add", loadAnimation, ...props });
}
export {
  IconEntry as default
};
