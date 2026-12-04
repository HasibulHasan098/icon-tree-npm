import {
  finger_scan_default
} from "../chunk-XMTPEN7Q.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/finger-scan.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(finger_scan_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "finger-scan", loadAnimation, ...props });
}
export {
  IconEntry as default
};
