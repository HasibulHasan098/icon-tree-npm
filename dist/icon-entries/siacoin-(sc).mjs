import {
  siacoin_sc_default
} from "../chunk-K72M5FW3.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/siacoin-(sc).tsx
import React from "react";
var loadAnimation = () => Promise.resolve(siacoin_sc_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "siacoin-(sc)", loadAnimation, ...props });
}
export {
  IconEntry as default
};
