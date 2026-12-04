import {
  spotify_default
} from "../chunk-CD3BAYJF.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/spotify.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(spotify_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "spotify", loadAnimation, ...props });
}
export {
  IconEntry as default
};
