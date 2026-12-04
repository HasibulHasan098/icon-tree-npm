import {
  pet_default
} from "../chunk-QU2T77SQ.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/pet.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(pet_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "pet", loadAnimation, ...props });
}
export {
  IconEntry as default
};
