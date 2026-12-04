import {
  blogger_default
} from "../chunk-HW4W2S5D.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/blogger.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(blogger_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "blogger", loadAnimation, ...props });
}
export {
  IconEntry as default
};
