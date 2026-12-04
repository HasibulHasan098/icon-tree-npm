import {
  medal_default
} from "../chunk-DLMVPFCB.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/medal.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(medal_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "medal", loadAnimation, ...props });
}
export {
  IconEntry as default
};
