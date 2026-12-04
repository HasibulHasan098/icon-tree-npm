import {
  menu_board_default
} from "../chunk-6IMJWIBE.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/menu-board.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(menu_board_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "menu-board", loadAnimation, ...props });
}
export {
  IconEntry as default
};
