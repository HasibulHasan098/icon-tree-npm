import {
  home_default
} from "../chunk-SPG3TOZW.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/home.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(home_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "home", loadAnimation, ...props });
}
export {
  IconEntry as default
};
