/**
 * AWS-DFD-Visualizer (CloudFlow): Canvas-Native Auto-Legend Overlay
 *
 * Draws a translucent SVG legend anchored in the bottom-left corner of the
 * SVG canvas so SVG/PDF exports remain self-contained without HTML clipping.
 */
import React, { useMemo } from 'react';
import { buildLegendEntries, sanitizeFallbackUrl } from '../constants';

const MAX_VISIBLE_ROWS = 10;

export const CanvasLegend = ({ nodes = [], config = {}, globalAdapter, isDarkTheme = false, viewBoxHeight = 1000 }) => {
    const showLegend = String(config?.showLegend || 'false') === 'true';
    const fallbackUrl = sanitizeFallbackUrl(config?.missingImageURL);

    const entries = useMemo(() => {
        if (!showLegend) return [];
        return buildLegendEntries(nodes, globalAdapter, fallbackUrl);
    }, [showLegend, nodes, globalAdapter, fallbackUrl]);

    if (!showLegend || entries.length === 0) return null;

    const visibleEntries = entries.slice(0, MAX_VISIBLE_ROWS);
    const hiddenCount = Math.max(0, entries.length - MAX_VISIBLE_ROWS);
    const rowHeight = 24;
    const headerHeight = 28;
    const footerHeight = hiddenCount > 0 ? 20 : 8;
    const boxWidth = 250;
    const boxHeight = headerHeight + (visibleEntries.length * rowHeight) + footerHeight;
    const xPos = 20;
    const yPos = Math.max(20, (viewBoxHeight || 1000) - boxHeight - 20);

    const bgColor = isDarkTheme ? 'rgba(15, 23, 42, 0.88)' : 'rgba(255, 255, 255, 0.92)';
    const borderColor = isDarkTheme ? '#334155' : '#cbd5e1';
    const titleColor = isDarkTheme ? '#f8fafc' : '#0f172a';
    const textColor = isDarkTheme ? '#cbd5e1' : '#334155';
    const mutedColor = isDarkTheme ? '#94a3b8' : '#64748b';

    return (
        <g
            className="canvas-legend"
            transform={`translate(${xPos}, ${yPos})`}
            pointerEvents="none"
        >
            <rect
                width={boxWidth}
                height={boxHeight}
                rx={10}
                ry={10}
                fill={bgColor}
                stroke={borderColor}
                strokeWidth={1.2}
            />
            <text
                x={12}
                y={19}
                fontSize={12}
                fontWeight="bold"
                fill={titleColor}
                fontFamily="Inter, sans-serif"
            >
                {`Legend (${entries.length} ${entries.length === 1 ? 'type' : 'types'})`}
            </text>
            <line x1={10} y1={25} x2={boxWidth - 10} y2={25} stroke={borderColor} strokeWidth={0.8} />

            {visibleEntries.map((entry, idx) => {
                const rowY = headerHeight + (idx * rowHeight);
                const truncatedName = entry.label.length > 23 ? `${entry.label.slice(0, 20)}...` : entry.label;
                return (
                    <g key={`legend-item-${idx}`} className="canvas-legend-item" transform={`translate(12, ${rowY})`}>
                        <rect width={18} height={18} rx={4} fill="#232F3E" />
                        <image
                            href={entry.iconPath}
                            x={2}
                            y={2}
                            width={14}
                            height={14}
                            preserveAspectRatio="xMidYMid meet"
                        />
                        <text
                            x={26}
                            y={13}
                            fontSize={11}
                            fill={textColor}
                            fontFamily="Inter, sans-serif"
                        >
                            {truncatedName}
                        </text>
                        <text
                            x={boxWidth - 22}
                            y={13}
                            fontSize={10}
                            fontWeight="bold"
                            fill={mutedColor}
                            textAnchor="end"
                            fontFamily="Inter, sans-serif"
                        >
                            {`×${entry.count}`}
                        </text>
                    </g>
                );
            })}

            {hiddenCount > 0 && (
                <text
                    x={12}
                    y={headerHeight + (visibleEntries.length * rowHeight) + 12}
                    fontSize={10}
                    fontStyle="italic"
                    fill={mutedColor}
                    fontFamily="Inter, sans-serif"
                >
                    {`+ ${hiddenCount} more component type${hiddenCount === 1 ? '' : 's'}`}
                </text>
            )}
        </g>
    );
};

export default CanvasLegend;
