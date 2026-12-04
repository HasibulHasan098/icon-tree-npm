import {
  iost_iost_default
} from "../chunk-IF2B4TVB.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/iost-iost.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(iost_iost_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "iost-iost", loadAnimation, ...props });
}
export {
  IconEntry as default
};
