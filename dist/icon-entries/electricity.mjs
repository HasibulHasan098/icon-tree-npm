import {
  electricity_default
} from "../chunk-CFZUSMVT.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/electricity.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(electricity_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "electricity", loadAnimation, ...props });
}
export {
  IconEntry as default
};
