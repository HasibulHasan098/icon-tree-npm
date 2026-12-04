import {
  gas_station_default
} from "../chunk-RY556G7U.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/gas-station.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(gas_station_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "gas-station", loadAnimation, ...props });
}
export {
  IconEntry as default
};
