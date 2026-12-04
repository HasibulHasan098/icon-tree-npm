import {
  security_card_default
} from "../chunk-MI3G72TM.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/security-card.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(security_card_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "security-card", loadAnimation, ...props });
}
export {
  IconEntry as default
};
