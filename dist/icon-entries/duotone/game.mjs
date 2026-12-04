import {
  game_default
} from "../../chunk-YYWNXGLS.mjs";
import {
  IconRenderer
} from "../../chunk-T6KG3RXQ.mjs";

// src/icon-entries/duotone/game.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(game_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "duotone/game", loadAnimation, ...props });
}
export {
  IconEntry as default
};
