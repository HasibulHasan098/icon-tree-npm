import {
  gps_default
} from "../chunk-VHV5I7Z7.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/gps.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(gps_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "gps", loadAnimation, ...props });
}
export {
  IconEntry as default
};
