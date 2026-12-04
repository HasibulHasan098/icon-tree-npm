import {
  ontology_ont_default
} from "../chunk-ATXGWIKV.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/ontology-(ont).tsx
import React from "react";
var loadAnimation = () => Promise.resolve(ontology_ont_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "ontology-(ont)", loadAnimation, ...props });
}
export {
  IconEntry as default
};
