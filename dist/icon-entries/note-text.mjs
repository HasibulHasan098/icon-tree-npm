import {
  note_text_default
} from "../chunk-RWLW6EO5.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/note-text.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(note_text_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "note-text", loadAnimation, ...props });
}
export {
  IconEntry as default
};
