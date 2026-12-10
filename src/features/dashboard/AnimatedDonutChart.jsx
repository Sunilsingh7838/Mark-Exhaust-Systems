import React, { useEffect, useState } from 'react';
import { Box, Tooltip, Typography } from '@mui/material';

export default function AnimatedDonutChart({
  segments,
  centerValue,
  centerLabel,
  unitSuffix = '',
  size = 156,
  strokeWidth = 22,
}) {
  const [animated, setAnimated] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimated(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const total = segments.reduce((sum, item) => sum + item.value, 0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  let cumulativePercent = 0;

  return (
    <Box
      sx={{
        position: 'relative',
        width: size,
        height: size,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ transform: 'rotate(-90deg)' }}
      >
        {/* Base Ring */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="rgba(148, 163, 184, 0.14)"
          strokeWidth={strokeWidth}
        />

        {segments.map((segment, index) => {
          if (segment.value <= 0 || total <= 0) return null;
          const fraction = segment.value / total;
          const gap = segments.filter((s) => s.value > 0).length > 1 ? 3 : 0;
          const dashLength = Math.max(0, fraction * circumference - gap);
          const dashOffset = -cumulativePercent * circumference;
          cumulativePercent += fraction;

          const isHovered = hoveredIndex === index;

          return (
            <Tooltip
              key={segment.label}
              arrow
              placement="top"
              title={`${segment.label}: ${segment.value}${unitSuffix} (${(fraction * 100).toFixed(1)}%)`}
            >
              <circle
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke={segment.color}
                strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                strokeDasharray={`${animated ? dashLength : 0} ${circumference}`}
                strokeDashoffset={dashOffset}
                strokeLinecap="butt"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  cursor: 'pointer',
                  transition: `stroke-dasharray 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${index * 90}ms, stroke-width 0.2s ease`,
                }}
              />
            </Tooltip>
          );
        })}
      </svg>

      {/* Center Readout */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: size,
          height: size,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          textAlign: 'center',
          px: 2,
        }}
      >
        <Typography variant="h5" fontWeight={800} color="text.primary" lineHeight={1.1}>
          {hoveredIndex !== null ? segments[hoveredIndex].value : centerValue}
        </Typography>
        <Typography
          variant="caption"
          color="text.secondary"
          fontWeight={600}
          sx={{ fontSize: '0.7rem', lineHeight: 1.2, mt: 0.3 }}
        >
          {hoveredIndex !== null ? segments[hoveredIndex].label : centerLabel}
        </Typography>
      </Box>
    </Box>
  );
}
