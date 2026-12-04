import {
  menu_default
} from "../chunk-HHKG4APH.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/menu.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(menu_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "menu", loadAnimation, ...props });
}
export {
  IconEntry as default
};
