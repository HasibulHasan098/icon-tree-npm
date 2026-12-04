import {
  ruler_default
} from "../chunk-WMMV2TWT.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/ruler.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(ruler_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "ruler", loadAnimation, ...props });
}
export {
  IconEntry as default
};
