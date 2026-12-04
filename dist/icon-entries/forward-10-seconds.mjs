import {
  forward_10_seconds_default
} from "../chunk-EY574MJM.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/forward-10-seconds.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(forward_10_seconds_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "forward-10-seconds", loadAnimation, ...props });
}
export {
  IconEntry as default
};
