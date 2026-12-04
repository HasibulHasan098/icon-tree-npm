import {
  scan_barcode_default
} from "../chunk-FNE3VUDU.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/scan-barcode.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(scan_barcode_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "scan-barcode", loadAnimation, ...props });
}
export {
  IconEntry as default
};
