import {
  shield_default
} from "../chunk-WSOL6QBP.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/shield.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(shield_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "shield", loadAnimation, ...props });
}
export {
  IconEntry as default
};
