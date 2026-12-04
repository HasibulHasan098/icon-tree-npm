import {
  note_square_default
} from "../chunk-WUZ7FAMP.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/note-square.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(note_square_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "note-square", loadAnimation, ...props });
}
export {
  IconEntry as default
};
