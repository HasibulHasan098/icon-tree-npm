import {
  empty_wallet_default
} from "../chunk-WIEINA3F.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/empty-wallet.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(empty_wallet_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "empty-wallet", loadAnimation, ...props });
}
export {
  IconEntry as default
};
