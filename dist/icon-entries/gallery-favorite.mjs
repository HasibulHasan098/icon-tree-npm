import {
  gallery_favorite_default
} from "../chunk-W5Q5Q4KH.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/gallery-favorite.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(gallery_favorite_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "gallery-favorite", loadAnimation, ...props });
}
export {
  IconEntry as default
};
