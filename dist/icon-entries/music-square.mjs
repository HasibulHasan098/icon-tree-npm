import {
  music_square_default
} from "../chunk-ZQOZ6MVU.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/music-square.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(music_square_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "music-square", loadAnimation, ...props });
}
export {
  IconEntry as default
};
