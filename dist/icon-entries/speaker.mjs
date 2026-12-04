import {
  speaker_default
} from "../chunk-ANNVDXRT.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/speaker.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(speaker_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "speaker", loadAnimation, ...props });
}
export {
  IconEntry as default
};
