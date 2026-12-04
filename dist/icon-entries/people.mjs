import {
  people_default
} from "../chunk-Q3VIFI4E.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/people.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(people_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "people", loadAnimation, ...props });
}
export {
  IconEntry as default
};
