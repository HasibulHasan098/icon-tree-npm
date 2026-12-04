import {
  voice_square_default
} from "../chunk-IHLA3MRS.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/voice-square.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(voice_square_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "voice-square", loadAnimation, ...props });
}
export {
  IconEntry as default
};
