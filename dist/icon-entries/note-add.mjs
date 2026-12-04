import {
  note_add_default
} from "../chunk-YGOQHUMJ.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/note-add.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(note_add_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "note-add", loadAnimation, ...props });
}
export {
  IconEntry as default
};
