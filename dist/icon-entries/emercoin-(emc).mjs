import {
  emercoin_emc_default
} from "../chunk-BIPC5ZMH.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/emercoin-(emc).tsx
import React from "react";
var loadAnimation = () => Promise.resolve(emercoin_emc_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "emercoin-(emc)", loadAnimation, ...props });
}
export {
  IconEntry as default
};
