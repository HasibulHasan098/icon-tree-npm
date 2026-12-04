import {
  smileys_default
} from "../chunk-P5CPMBMQ.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/smileys.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(smileys_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "smileys", loadAnimation, ...props });
}
export {
  IconEntry as default
};
