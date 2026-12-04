import {
  story_default
} from "../chunk-ZIURAVIC.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/story.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(story_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "story", loadAnimation, ...props });
}
export {
  IconEntry as default
};
