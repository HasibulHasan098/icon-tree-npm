import {
  tether_usdt_default
} from "../chunk-MNGRUSXQ.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/tether-usdt.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(tether_usdt_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "tether-usdt", loadAnimation, ...props });
}
export {
  IconEntry as default
};
