import {
  activity_default
} from "../chunk-FE7NCMMO.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/activity.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(activity_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "activity", loadAnimation, ...props });
}
export {
  IconEntry as default
};
