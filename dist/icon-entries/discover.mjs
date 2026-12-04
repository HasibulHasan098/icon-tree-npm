import {
  discover_default
} from "../chunk-IGHMSV4K.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/discover.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(discover_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "discover", loadAnimation, ...props });
}
export {
  IconEntry as default
};
