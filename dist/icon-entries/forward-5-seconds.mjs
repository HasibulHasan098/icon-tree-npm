import {
  forward_5_seconds_default
} from "../chunk-HXS3OFNZ.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/forward-5-seconds.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(forward_5_seconds_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "forward-5-seconds", loadAnimation, ...props });
}
export {
  IconEntry as default
};
