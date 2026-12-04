import {
  music_circle_default
} from "../chunk-G2O6Z3TN.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/music-circle.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(music_circle_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "music-circle", loadAnimation, ...props });
}
export {
  IconEntry as default
};
