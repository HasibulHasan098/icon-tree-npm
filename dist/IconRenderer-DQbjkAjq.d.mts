import React from 'react';

interface IconRendererProps {
    id: string;
    loadAnimation: () => Promise<unknown>;
    size?: number | string;
    color?: string;
    mode?: "static" | "loop" | "onClick" | "hover";
    onClick?: () => void;
    bindId?: string;
    resetAfterPlay?: boolean;
    className?: string;
    style?: React.CSSProperties;
}

export type { IconRendererProps as I };
