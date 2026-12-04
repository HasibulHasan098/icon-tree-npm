import {
  message_search_default
} from "../chunk-E2NGSI4A.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/message-search.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(message_search_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "message-search", loadAnimation, ...props });
}
export {
  IconEntry as default
};
