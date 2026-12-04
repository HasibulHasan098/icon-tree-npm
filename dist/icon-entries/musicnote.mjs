import {
  musicnote_default
} from "../chunk-4X5JV6OS.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/musicnote.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(musicnote_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "musicnote", loadAnimation, ...props });
}
export {
  IconEntry as default
};
