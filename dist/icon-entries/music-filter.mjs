import {
  music_filter_default
} from "../chunk-AQ7K5AVQ.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/music-filter.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(music_filter_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "music-filter", loadAnimation, ...props });
}
export {
  IconEntry as default
};
