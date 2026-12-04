import {
  video_play_default
} from "../chunk-73PHOOGO.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/video-play.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(video_play_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "video-play", loadAnimation, ...props });
}
export {
  IconEntry as default
};
