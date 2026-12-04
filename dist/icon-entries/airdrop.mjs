import {
  airdrop_default
} from "../chunk-3AOVWWRY.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/airdrop.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(airdrop_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "airdrop", loadAnimation, ...props });
}
export {
  IconEntry as default
};
