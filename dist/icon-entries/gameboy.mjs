import {
  gameboy_default
} from "../chunk-AMXHHX34.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/gameboy.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(gameboy_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "gameboy", loadAnimation, ...props });
}
export {
  IconEntry as default
};
