import {
  music_square_add_default
} from "../../chunk-SUD5ROLO.mjs";
import {
  IconRenderer
} from "../../chunk-T6KG3RXQ.mjs";

// src/icon-entries/duotone/music-square-add.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(music_square_add_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "duotone/music-square-add", loadAnimation, ...props });
}
export {
  IconEntry as default
};
