import {
  smileys_default
} from "../../chunk-PGHBCGNG.mjs";
import {
  IconRenderer
} from "../../chunk-T6KG3RXQ.mjs";

// src/icon-entries/duotone/smileys.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(smileys_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "duotone/smileys", loadAnimation, ...props });
}
export {
  IconEntry as default
};
