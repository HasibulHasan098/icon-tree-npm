import {
  notification_circle_default
} from "../chunk-DMRK323U.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/notification-circle.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(notification_circle_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "notification-circle", loadAnimation, ...props });
}
export {
  IconEntry as default
};
