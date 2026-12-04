import {
  youtube_default
} from "../chunk-MS2KURUM.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/youtube.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(youtube_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "youtube", loadAnimation, ...props });
}
export {
  IconEntry as default
};
