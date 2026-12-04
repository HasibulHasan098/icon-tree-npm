import {
  clipboard_close_default
} from "../chunk-FGS5ACIA.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/clipboard-close.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(clipboard_close_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "clipboard-close", loadAnimation, ...props });
}
export {
  IconEntry as default
};
