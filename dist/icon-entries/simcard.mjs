import {
  simcard_default
} from "../chunk-7INGOJ6U.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/simcard.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(simcard_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "simcard", loadAnimation, ...props });
}
export {
  IconEntry as default
};
