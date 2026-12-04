import {
  user_tick_default
} from "../chunk-PR5OFGPF.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/user-tick.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(user_tick_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "user-tick", loadAnimation, ...props });
}
export {
  IconEntry as default
};
