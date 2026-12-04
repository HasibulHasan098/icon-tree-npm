import {
  settings_default
} from "../chunk-T2PQAIPC.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/settings.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(settings_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "settings", loadAnimation, ...props });
}
export {
  IconEntry as default
};
