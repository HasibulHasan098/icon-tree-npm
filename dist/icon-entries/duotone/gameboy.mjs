import {
  gameboy_default
} from "../../chunk-TLHGQFKJ.mjs";
import {
  IconRenderer
} from "../../chunk-T6KG3RXQ.mjs";

// src/icon-entries/duotone/gameboy.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(gameboy_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "duotone/gameboy", loadAnimation, ...props });
}
export {
  IconEntry as default
};
