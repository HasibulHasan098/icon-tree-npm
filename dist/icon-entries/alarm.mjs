import {
  alarm_default
} from "../chunk-OGG5LJWY.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/alarm.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(alarm_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "alarm", loadAnimation, ...props });
}
export {
  IconEntry as default
};
