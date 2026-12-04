import {
  stickynote_default
} from "../chunk-BEXA7A7G.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/stickynote.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(stickynote_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "stickynote", loadAnimation, ...props });
}
export {
  IconEntry as default
};
