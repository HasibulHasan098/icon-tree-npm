import {
  directbox_send_default
} from "../chunk-YZ2S2NTS.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/directbox-send.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(directbox_send_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "directbox-send", loadAnimation, ...props });
}
export {
  IconEntry as default
};
