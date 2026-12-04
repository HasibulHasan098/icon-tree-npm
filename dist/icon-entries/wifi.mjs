import {
  wifi_default
} from "../chunk-FB4MOSLU.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/wifi.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(wifi_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "wifi", loadAnimation, ...props });
}
export {
  IconEntry as default
};
