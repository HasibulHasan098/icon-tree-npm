import {
  strongbox_default
} from "../chunk-DI2YMGBA.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/strongbox.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(strongbox_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "strongbox", loadAnimation, ...props });
}
export {
  IconEntry as default
};
