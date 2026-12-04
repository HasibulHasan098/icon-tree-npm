import {
  music_square_remove_default
} from "../chunk-KWVR2RID.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/music-square-remove.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(music_square_remove_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "music-square-remove", loadAnimation, ...props });
}
export {
  IconEntry as default
};
