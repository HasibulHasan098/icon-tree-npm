import {
  game_default
} from "../chunk-UZAW3RJN.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/game.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(game_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "game", loadAnimation, ...props });
}
export {
  IconEntry as default
};
