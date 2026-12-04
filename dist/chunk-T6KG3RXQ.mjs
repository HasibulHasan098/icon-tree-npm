// src/recolor.ts
function hexToRgba(hex) {
  let h = hex.replace("#", "");
  if (h.length === 3) {
    h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  }
  return [
    parseInt(h.substring(0, 2), 16) / 255,
    parseInt(h.substring(2, 4), 16) / 255,
    parseInt(h.substring(4, 6), 16) / 255,
    1
  ];
}
function recolorLayer(layer, colorArray) {
  if (layer.layers) {
    for (const sub of layer.layers) {
      recolorLayer(sub, colorArray);
    }
  }
  if (layer.shapes) {
    for (const shape of layer.shapes) {
      recolorShape(shape, colorArray);
    }
  }
}
function recolorShape(shape, colorArray) {
  if ((shape.ty === "fl" || shape.ty === "st") && shape.c?.k) {
    shape.c.k = colorArray;
  }
  if (shape.it) {
    for (const child of shape.it) {
      recolorShape(child, colorArray);
    }
  }
}
function recolorLottie(json, color) {
  const clone = JSON.parse(JSON.stringify(json));
  const colorArray = hexToRgba(color);
  if (clone.layers) {
    for (const layer of clone.layers) {
      recolorLayer(layer, colorArray);
    }
  }
  return clone;
}
var memoCache = /* @__PURE__ */ new Map();
function getRecoloredLottie(iconId, json, color) {
  const key = `${iconId}-${color}`;
  const cached = memoCache.get(key);
  if (cached) return cached;
  const result = recolorLottie(json, color);
  memoCache.set(key, result);
  return result;
}

// src/IconRenderer.tsx
import React from "react";
import { useLottie } from "lottie-react";
var FALLBACK_COLOR = "#000000";
function cssColorToHex(color) {
  if (/^#[\da-f]{3}(?:[\da-f]{3})?$/i.test(color)) return color;
  const match = color.match(/^rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)/i);
  if (!match) return FALLBACK_COLOR;
  return `#${match.slice(1, 4).map((channel) => Math.round(Number(channel)).toString(16).padStart(2, "0")).join("")}`;
}
function useLatestRef(value) {
  const ref = React.useRef(value);
  ref.current = value;
  return ref;
}
function IconRenderer({
  id,
  loadAnimation,
  size = 24,
  color = "currentColor",
  mode = "static",
  onClick,
  bindId,
  resetAfterPlay = true,
  className,
  style
}) {
  const rawJsonRef = React.useRef(null);
  const rootRef = React.useRef(null);
  const [jsonReady, setJsonReady] = React.useState(false);
  const [lottieInit, setLottieInit] = React.useState(false);
  const [inheritedColor, setInheritedColor] = React.useState(FALLBACK_COLOR);
  const resetAfterPlayRef = useLatestRef(resetAfterPlay);
  const modeRef = useLatestRef(mode);
  const onClickRef = useLatestRef(onClick);
  const resolvedColor = color === "currentColor" ? inheritedColor : color;
  React.useEffect(() => {
    if (color !== "currentColor" || !rootRef.current || typeof window === "undefined") return;
    const nextColor = cssColorToHex(window.getComputedStyle(rootRef.current).color);
    setInheritedColor((current) => current === nextColor ? current : nextColor);
  }, [color, id, style?.color]);
  React.useEffect(() => {
    let cancelled = false;
    rawJsonRef.current = null;
    setJsonReady(false);
    loadAnimation().then((json) => {
      if (!cancelled) {
        const data = json.default ?? json;
        rawJsonRef.current = data;
        setJsonReady(true);
      }
    }).catch(() => {
      if (!cancelled) rawJsonRef.current = null;
    });
    return () => {
      cancelled = true;
    };
  }, [id, loadAnimation]);
  const animationData = React.useMemo(() => {
    if (!rawJsonRef.current) return null;
    return getRecoloredLottie(id, rawJsonRef.current, resolvedColor);
  }, [id, resolvedColor, jsonReady]);
  const { View, animationItem } = useLottie({
    animationData: animationData ?? void 0,
    autoplay: false,
    loop: false,
    onDOMLoaded: () => setLottieInit(true),
    onComplete: () => {
      if (resetAfterPlayRef.current) animationItem?.goToAndStop(0, true);
    }
  });
  const animRef = useLatestRef(animationItem);
  React.useEffect(() => {
    const item = animRef.current;
    if (!lottieInit || !item) return;
    if (modeRef.current === "loop") {
      item.loop = true;
      item.play();
    } else {
      item.loop = false;
      item.goToAndStop(0, true);
    }
  }, [lottieInit, mode]);
  const handleClick = React.useCallback(() => {
    if (modeRef.current === "onClick") {
      animRef.current?.goToAndPlay(0, true);
      onClick?.();
    }
  }, [mode, onClick]);
  const handleMouseEnter = React.useCallback(() => {
    if (modeRef.current === "hover") animRef.current?.goToAndPlay(0, true);
  }, [mode]);
  React.useEffect(() => {
    if (!bindId || typeof document === "undefined") return;
    const target = document.getElementById(bindId);
    if (!target) return;
    const triggerAnimation = () => {
      if (modeRef.current !== "onClick") return;
      animRef.current?.goToAndPlay(0, true);
      onClickRef.current?.();
    };
    target.addEventListener("click", triggerAnimation);
    return () => target.removeEventListener("click", triggerAnimation);
  }, [bindId]);
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      ref: rootRef,
      className,
      style: {
        width: size,
        height: size,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        lineHeight: 0,
        ...style
      },
      onClick: handleClick,
      onMouseEnter: handleMouseEnter
    },
    View
  );
}

export {
  recolorLottie,
  getRecoloredLottie,
  IconRenderer
};
