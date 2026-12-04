import {
  coin_default
} from "../chunk-VMPWQ2OZ.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/coin.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(coin_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "coin", loadAnimation, ...props });
}
export {
  IconEntry as default
};
