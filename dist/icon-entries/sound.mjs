import {
  sound_default
} from "../chunk-DOUL7MR7.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/sound.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(sound_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "sound", loadAnimation, ...props });
}
export {
  IconEntry as default
};
