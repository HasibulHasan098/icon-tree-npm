import {
  home_wifi_default
} from "../chunk-SQ4BWEUQ.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/home-wifi.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(home_wifi_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "home-wifi", loadAnimation, ...props });
}
export {
  IconEntry as default
};
