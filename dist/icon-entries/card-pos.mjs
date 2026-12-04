import {
  card_pos_default
} from "../chunk-NY2N244D.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/card-pos.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(card_pos_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "card-pos", loadAnimation, ...props });
}
export {
  IconEntry as default
};
