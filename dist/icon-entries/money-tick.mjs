import {
  money_tick_default
} from "../chunk-VK7LCHDM.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/money-tick.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(money_tick_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "money-tick", loadAnimation, ...props });
}
export {
  IconEntry as default
};
