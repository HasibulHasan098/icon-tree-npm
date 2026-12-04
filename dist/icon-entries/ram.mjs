import {
  ram_default
} from "../chunk-TOKT4F6A.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/ram.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(ram_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "ram", loadAnimation, ...props });
}
export {
  IconEntry as default
};
