import {
  music_playlist_default
} from "../chunk-WCGYHVBX.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/music-playlist.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(music_playlist_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "music-playlist", loadAnimation, ...props });
}
export {
  IconEntry as default
};
