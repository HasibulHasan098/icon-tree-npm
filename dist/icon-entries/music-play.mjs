import {
  music_play_default
} from "../chunk-6G4NU2WY.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/music-play.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(music_play_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "music-play", loadAnimation, ...props });
}
export {
  IconEntry as default
};
