import {
  trash_bin_default
} from "../chunk-NC3DSNB6.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/trash-bin.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(trash_bin_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "trash-bin", loadAnimation, ...props });
}
export {
  IconEntry as default
};
