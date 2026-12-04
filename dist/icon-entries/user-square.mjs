import {
  user_square_default
} from "../chunk-FK45SM5D.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/user-square.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(user_square_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "user-square", loadAnimation, ...props });
}
export {
  IconEntry as default
};
