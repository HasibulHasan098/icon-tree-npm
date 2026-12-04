import {
  music_square_search_default
} from "../chunk-KMWS4RQM.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/music-square-search.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(music_square_search_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "music-square-search", loadAnimation, ...props });
}
export {
  IconEntry as default
};
