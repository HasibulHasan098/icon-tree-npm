import {
  flash_slash_default
} from "../chunk-IOOSD4UH.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/flash-slash.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(flash_slash_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "flash-slash", loadAnimation, ...props });
}
export {
  IconEntry as default
};
