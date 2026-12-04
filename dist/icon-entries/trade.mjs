import {
  trade_default
} from "../chunk-7MJM3KHI.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/trade.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(trade_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "trade", loadAnimation, ...props });
}
export {
  IconEntry as default
};
