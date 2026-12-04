import {
  profile_tick_default
} from "../chunk-WLL645I3.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/profile-tick.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(profile_tick_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "profile-tick", loadAnimation, ...props });
}
export {
  IconEntry as default
};
