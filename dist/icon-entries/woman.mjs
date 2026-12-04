import {
  woman_default
} from "../chunk-5R3PNTTS.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/woman.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(woman_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "woman", loadAnimation, ...props });
}
export {
  IconEntry as default
};
