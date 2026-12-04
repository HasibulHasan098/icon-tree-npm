import {
  audio_square_default
} from "../chunk-DWYAVMJI.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/audio-square.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(audio_square_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "audio-square", loadAnimation, ...props });
}
export {
  IconEntry as default
};
