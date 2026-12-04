import {
  shop_default
} from "../chunk-PP7XES4F.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/shop.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(shop_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "shop", loadAnimation, ...props });
}
export {
  IconEntry as default
};
