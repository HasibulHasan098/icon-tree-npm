import {
  cards_default
} from "../chunk-RQBZTWW6.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/cards.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(cards_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "cards", loadAnimation, ...props });
}
export {
  IconEntry as default
};
