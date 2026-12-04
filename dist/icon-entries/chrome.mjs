import {
  chrome_default
} from "../chunk-4ONYB3LF.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/chrome.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(chrome_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "chrome", loadAnimation, ...props });
}
export {
  IconEntry as default
};
