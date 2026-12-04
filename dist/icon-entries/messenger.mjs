import {
  messenger_default
} from "../chunk-DM4GPXYA.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/messenger.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(messenger_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "messenger", loadAnimation, ...props });
}
export {
  IconEntry as default
};
