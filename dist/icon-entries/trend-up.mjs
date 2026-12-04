import {
  trend_up_default
} from "../chunk-W4KIMX4X.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/trend-up.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(trend_up_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "trend-up", loadAnimation, ...props });
}
export {
  IconEntry as default
};
