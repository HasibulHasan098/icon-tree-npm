import {
  twitch_default
} from "../chunk-HGCU24XZ.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/twitch.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(twitch_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "twitch", loadAnimation, ...props });
}
export {
  IconEntry as default
};
