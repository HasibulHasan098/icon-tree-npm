import {
  mini_music_square_default
} from "../chunk-QTRUF7BW.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/mini-music-square.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(mini_music_square_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "mini-music-square", loadAnimation, ...props });
}
export {
  IconEntry as default
};
