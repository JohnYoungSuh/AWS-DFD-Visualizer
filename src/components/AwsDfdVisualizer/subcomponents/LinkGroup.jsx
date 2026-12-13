/**
 * AWS-DFD-Visualizer: SVG Link and Link Label Components
 *
 * Renders graph relationships, dynamic edge stroke weighting (logarithmic),
 * status colors (red violation, amber noncompliant/planned, green/gray compliant),
 * and layered label capsules with row count badges.
 * Part of Release v2.9.0 Architecture Quality Hardening.
 */
import React from 'react';
import { getLinkGeometry, getEdgeStrokeWidth, getLinkLabelMetrics } from '../parsers/edgeBundler';

export const Link = ({ 
    link, 
    config, 
    onLinkClick, 
    isZeroTrust, 
    targetNode, 
    sourceNode, 
    onMouseEnter, 
    onMouseLeave 
}) => {
    const geom = getLinkGeometry(link, config, isZeroTrust, targetNode, sourceNode);
    if (!geom) return null;
    const { d, strokeColor, strokeDash, markerEnd, isViolated, isNonCompliant, isPlanned } = geom;

    const edgeCount = link.count || 1;
    const edgeStrokeWidth = getEdgeStrokeWidth(edgeCount);
    const paintStatus = isViolated ? 'violation' : (isNonCompliant ? 'noncompliant' : (isPlanned ? 'planned' : 'ok'));

    return (
        <g 
            className="link-group" 
            data-status={paintStatus} 
            data-edge-label={link.label || ''} 
            onMouseEnter={onMouseEnter} 
            onMouseLeave={onMouseLeave} 
            onClick={(e) => onLinkClick && onLinkClick(e, link)} 
            style={{ cursor: 'pointer' }}
        >
            <path d={d} stroke="transparent" fill="none" strokeWidth={Math.max(25, edgeStrokeWidth + 12)} />
            <path 
                d={d} 
                stroke={strokeColor} 
                fill="none" 
                strokeWidth={edgeStrokeWidth} 
                strokeDasharray={strokeDash} 
                markerEnd={markerEnd} 
                data-edge-count={edgeCount} 
                data-status={paintStatus} 
            />
        </g>
    );
};

export const LinkLabel = ({ 
    link, 
    config, 
    onLinkClick, 
    isZeroTrust, 
    targetNode, 
    sourceNode, 
    isHovered, 
    onMouseEnter, 
    onMouseLeave,
    resolvedPosition
}) => {
    const geom = getLinkGeometry(link, config, isZeroTrust, targetNode, sourceNode);
    if (!geom) return null;
    const { midX, midY, isViolated, isNonCompliant, isPlanned } = geom;
    const metrics = getLinkLabelMetrics(link, config, geom);
    if (!metrics.displayLabel && !metrics.hasBoundaries) return null;

    const labelX = resolvedPosition ? resolvedPosition.midX : midX;
    const labelY = resolvedPosition ? resolvedPosition.midY : midY;
    const anchorDx = resolvedPosition ? (resolvedPosition.anchorX - labelX) : 0;
    const anchorDy = resolvedPosition ? (resolvedPosition.anchorY - labelY) : 0;
    const isOffset = Boolean(resolvedPosition?.isOffset);

    const accent = isViolated ? '#FF0000' : (isNonCompliant || isPlanned ? '#FFA500' : '#D5D7D8');
    const textFill = isViolated ? '#FF0000' : (isNonCompliant || isPlanned ? '#B45309' : '#232F3E');

    const {
        fontSize,
        pillWidth: dynamicBgWidth,
        displayLabel,
        hasBoundaries,
        boundaryLabel,
        badgeFontSize,
        boundaryBadgeWidth,
        badgeHeight
    } = metrics;

    const displayFontSize = isHovered ? Math.round(fontSize * 1.15) : fontSize;
    const displayBgWidth = isHovered ? Math.ceil(dynamicBgWidth * 1.15) : dynamicBgWidth;
    const pillRectHeight = displayFontSize + 16;

    const edgeCount = link.count || 1;
    const showCountBadge = isHovered && edgeCount > 1;
    const countLabel = `×${edgeCount} rows`;
    const countFontSize = badgeFontSize;
    const countBadgeWidth = Math.ceil(countLabel.length * countFontSize * 0.58) + 16;

    const baseBadgeY = displayLabel ? (pillRectHeight / 2 + 4) : -(badgeHeight / 2);
    const boundaryBadgeY = showCountBadge ? (baseBadgeY + badgeHeight + 4) : baseBadgeY;

    return (
        <g 
            className="link-label-group" 
            transform={`translate(${labelX},${labelY})`} 
            data-label-offset={isOffset ? 'true' : 'false'}
            onMouseEnter={onMouseEnter} 
            onMouseLeave={onMouseLeave} 
            onClick={(e) => onLinkClick && onLinkClick(e, link)} 
            style={{ cursor: 'pointer' }}
        >
            {isOffset && (
                <line
                    className="link-label-leader"
                    x1={0}
                    y1={0}
                    x2={anchorDx}
                    y2={anchorDy}
                    stroke="#94a3b8"
                    strokeWidth={1}
                    strokeDasharray="3,3"
                    strokeOpacity={0.65}
                    pointerEvents="none"
                />
            )}

            {displayLabel && (
                <>
                    <rect 
                        width={displayBgWidth} 
                        height={pillRectHeight} 
                        rx={15} 
                        style={{ fill: '#ffffff' }}
                        stroke={accent} 
                        strokeWidth={isViolated || isNonCompliant || isPlanned ? 2 : (isHovered ? 1.5 : 1)}
                        x={-(displayBgWidth / 2)} 
                        y={-(pillRectHeight / 2)} 
                    />
                    <text 
                        textAnchor="middle" 
                        dy={displayFontSize / 3} 
                        fontSize={displayFontSize} 
                        fontWeight={isViolated || isNonCompliant || isPlanned || isHovered ? "bold" : "normal"}
                        fill={textFill}
                        style={{
                            textShadow: isHovered ? '0 0 4px #fff' : 'none'
                        }}
                    >
                        {displayLabel}
                    </text>
                </>
            )}
            
            {/* Edge count badge shown on hover when aggregated */}
            {showCountBadge && (
                <g className="link-count-badge" transform={`translate(0, ${baseBadgeY})`}>
                    <rect
                        width={countBadgeWidth}
                        height={badgeHeight}
                        rx={8}
                        x={-(countBadgeWidth / 2)}
                        y={0}
                        style={{ fill: '#4A90D9' }}
                    />
                    <text
                        textAnchor="middle"
                        dy={countFontSize * 0.75}
                        fontSize={countFontSize}
                        fontWeight="600"
                        fill="#ffffff"
                    >
                        {countLabel}
                    </text>
                </g>
            )}

            {/* Boundary attribute badge attached to link */}
            {hasBoundaries && (
                <g className="link-boundary-badge" transform={`translate(0, ${boundaryBadgeY})`}>
                    <rect
                        width={boundaryBadgeWidth}
                        height={badgeHeight}
                        rx={8}
                        x={-(boundaryBadgeWidth / 2)}
                        y={0}
                        style={{ fill: '#6366F1' }}
                    />
                    <text
                        textAnchor="middle"
                        dy={badgeFontSize * 0.75}
                        fontSize={badgeFontSize}
                        fontWeight="600"
                        fill="#ffffff"
                    >
                        {boundaryLabel}
                    </text>
                </g>
            )}
        </g>
    );
};

export default { Link, LinkLabel };
