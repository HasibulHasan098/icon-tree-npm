import {
  music_default
} from "../chunk-YLZNJEIT.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/music.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(music_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "music", loadAnimation, ...props });
}
export {
  IconEntry as default
};
