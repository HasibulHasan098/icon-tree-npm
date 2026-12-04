import {
  paperclip_default
} from "../chunk-I77B3TTR.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/paperclip.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(paperclip_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "paperclip", loadAnimation, ...props });
}
export {
  IconEntry as default
};
