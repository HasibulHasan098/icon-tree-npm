import {
  play_default
} from "../chunk-Z7B2XNG4.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/play.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(play_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "play", loadAnimation, ...props });
}
export {
  IconEntry as default
};
