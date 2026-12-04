import React from "react";
import IconRenderer from "./IconRenderer";
import { registry, duotoneRegistry, type IconId, type DuotoneIconId } from "./registry";
import type { IconRendererProps } from "./IconRenderer";

type BaseProps = Omit<IconRendererProps, "id" | "loadAnimation">;

export type IconType = "outline" | "duotone";

export type IconProps =
  | (BaseProps & { id: IconId; type?: "outline" })
  | (BaseProps & { id: DuotoneIconId; type: "duotone" });

export default function Icon(props: IconProps) {
  if (props.type === "duotone") {
    const { id, type: _type, ...rest } = props;
    // Prefixed so the recolor cache never mixes outline and duotone variants of the same icon.
    return <IconRenderer id={`duotone/${id}`} loadAnimation={duotoneRegistry[id]} {...rest} />;
  }
  const { id, type: _type, ...rest } = props;
  return <IconRenderer id={id} loadAnimation={registry[id]} {...rest} />;
}
