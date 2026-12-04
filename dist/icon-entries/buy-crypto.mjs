import {
  buy_crypto_default
} from "../chunk-2RAXFYJD.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/buy-crypto.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(buy_crypto_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "buy-crypto", loadAnimation, ...props });
}
export {
  IconEntry as default
};
