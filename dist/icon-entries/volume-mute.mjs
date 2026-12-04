import {
  volume_mute_default
} from "../chunk-NMNCWXFO.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/volume-mute.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(volume_mute_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "volume-mute", loadAnimation, ...props });
}
export {
  IconEntry as default
};
