
import React, { useEffect, useState } from 'react';
import { Box, Paper, Stack, Tooltip, Typography } from '@mui/material';

export default function HourlyProductionChart({ data = [] }) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setAnimated(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const maxBar = 1000;
  const maxCum = 6000;
  const yTicksLeft = [1000, 750, 500, 250, 0];
  const yTicksRight = [6000, 4500, 3000, 1500, 0];

  // Calculate percentage coordinates so circles and lines never stretch or misalign
  const points = data.map((item, idx) => {
    const xPct = data.length > 0 ? ((idx + 0.5) / data.length) * 100 : 0;
    const ratio = animated ? Math.min(item.cumulative / maxCum, 1) : 0;
    const yPct = 100 - ratio * 100;
    return { xPct, yPct, value: item.cumulative, slot: item.slot };
  });

  const polylinePoints = points.map((p) => `${p.xPct},${p.yPct}`).join(' ');

  return (
    <Paper sx={{ p: { xs: 2, sm: 2.5 }, height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header & Legend */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={1}
        mb={2.5}
      >
        <Typography variant="subtitle1" fontWeight={600} color="text.primary">
          Hourly Production (Today)
        </Typography>

        <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
          <Stack direction="row" spacing={0.75} alignItems="center">
            <Box sx={{ width: 10, height: 10, borderRadius: 0.5, bgcolor: '#0ea5e9' }} />
            <Typography variant="caption" color="text.secondary">
              Actual
            </Typography>
          </Stack>
          <Stack direction="row" spacing={0.75} alignItems="center">
            <Box sx={{ width: 10, height: 10, borderRadius: 0.5, bgcolor: '#64748b' }} />
            <Typography variant="caption" color="text.secondary">
              Target
            </Typography>
          </Stack>
          <Stack direction="row" spacing={0.75} alignItems="center">
            <Box sx={{ width: 14, height: 3, borderRadius: 1, bgcolor: '#facc15' }} />
            <Typography variant="caption" color="text.secondary">
              Cumulative
            </Typography>
          </Stack>
        </Stack>
      </Stack>

      {/* Main Chart Grid (Aligns Y-Axes directly with the Plot Area, excluding X-Axis height) */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: '40px 1fr 44px',
          gridTemplateRows: '1fr auto',
          flexGrow: 1,
          minHeight: 230,
          pt: 1,
        }}
      >
        {/* Left Y Axis */}
        <Box sx={{ position: 'relative', pr: 1.25 }}>
          {yTicksLeft.map((tick, index) => (
            <Typography
              key={tick}
              variant="caption"
              sx={{
                position: 'absolute',
                right: 10,
                top: `${(index / (yTicksLeft.length - 1)) * 100}%`,
                transform: 'translateY(-50%)',
                color: '#64748b',
                fontSize: '0.7rem',
                lineHeight: 1,
              }}
            >
              {tick}
            </Typography>
          ))}
        </Box>

        {/* Plot Area */}
        <Box sx={{ position: 'relative', minHeight: 190 }}>
          {/* Horizontal Grid Lines */}
          <Box sx={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            {yTicksLeft.map((tick, index) => (
              <Box
                key={tick}
                sx={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: `${(index / (yTicksLeft.length - 1)) * 100}%`,
                  borderTop:
                    index === yTicksLeft.length - 1
                      ? '1px solid rgba(148, 163, 184, 0.35)'
                      : '1px dashed rgba(148, 163, 184, 0.2)',
                }}
              />
            ))}
          </Box>

          {/* Padded Inner Plot Container (Keeps Bars & Line Overlay 100% Aligned) */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: { xs: 4, sm: 12 },
              right: { xs: 4, sm: 12 },
            }}
          >
            {/* Grouped Bars */}
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                display: 'grid',
                gridTemplateColumns: `repeat(${data.length}, 1fr)`,
                gap: { xs: 1, sm: 2 },
                alignItems: 'flex-end',
              }}
            >
              {data.map((item, idx) => {
                const actualHeightPct = animated ? Math.min((item.actual / maxBar) * 100, 100) : 0;
                const targetHeightPct = animated ? Math.min((item.target / maxBar) * 100, 100) : 0;

                return (
                  <Tooltip
                    key={item.slot}
                    arrow
                    placement="top"
                    title={
                      <Box>
                        <Typography variant="caption" fontWeight={700} display="block">
                          Slot: {item.slot}
                        </Typography>
                        <Typography variant="caption" display="block">
                          Actual: {item.actual} units
                        </Typography>
                        <Typography variant="caption" display="block">
                          Target: {item.target} units
                        </Typography>
                        <Typography variant="caption" display="block" sx={{ color: '#facc15' }}>
                          Cumulative: {item.cumulative.toLocaleString()} units
                        </Typography>
                      </Box>
                    }
                  >
                    <Box
                      sx={{
                        height: '100%',
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'center',
                        gap: 0.6,
                        cursor: 'pointer',
                        borderRadius: 1,
                        '&:hover': {
                          bgcolor: 'rgba(56, 189, 248, 0.06)',
                        },
                      }}
                    >
                      {/* Actual Bar */}
                      <Box
                        sx={{
                          width: { xs: 12, sm: 18 },
                          height: `${actualHeightPct}%`,
                          background: 'linear-gradient(180deg, #38bdf8 0%, #0284c7 100%)',
                          borderRadius: '4px 4px 0 0',
                          transition: `height 0.75s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 70}ms`,
                        }}
                      />
                      {/* Target Bar */}
                      <Box
                        sx={{
                          width: { xs: 12, sm: 18 },
                          height: `${targetHeightPct}%`,
                          bgcolor: 'rgba(148, 163, 184, 0.35)',
                          borderRadius: '4px 4px 0 0',
                          transition: `height 0.75s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 70}ms`,
                        }}
                      />
                    </Box>
                  </Tooltip>
                );
              })}
            </Box>

            {/* Cumulative Trend Line (Non-stretching SVG) */}
            <Box
              component="svg"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              sx={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                overflow: 'visible',
              }}
            >
              <polyline
                fill="none"
                stroke="#facc15"
                strokeWidth="2.5"
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={polylinePoints}
                style={{
                  transition: 'all 0.85s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </Box>

            {/* Crisp Circular Markers (HTML elements prevent SVG oval distortion) */}
            {points.map((pt) => (
              <Box
                key={pt.slot}
                sx={{
                  position: 'absolute',
                  left: `${pt.xPct}%`,
                  top: `${pt.yPct}%`,
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  bgcolor: '#0b1d36',
                  border: '2.5px solid #facc15',
                  transform: 'translate(-50%, -50%)',
                  pointerEvents: 'none',
                  transition: 'top 0.85s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            ))}
          </Box>
        </Box>

        {/* Right Y Axis */}
        <Box sx={{ position: 'relative', pl: 1.25 }}>
          {yTicksRight.map((tick, index) => (
            <Typography
              key={tick}
              variant="caption"
              sx={{
                position: 'absolute',
                left: 10,
                top: `${(index / (yTicksRight.length - 1)) * 100}%`,
                transform: 'translateY(-50%)',
                color: '#64748b',
                fontSize: '0.7rem',
                lineHeight: 1,
              }}
            >
              {tick}
            </Typography>
          ))}
        </Box>

        {/* Bottom-Left Spacer */}
        <Box />

        {/* X Axis Labels */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: `repeat(${data.length}, 1fr)`,
            gap: { xs: 1, sm: 2 },
            pt: 1,
            px: { xs: '4px', sm: '12px' },
            textAlign: 'center',
          }}
        >
          {data.map((item) => (
            <Typography
              key={item.slot}
              variant="caption"
              sx={{ color: '#94a3b8', fontSize: '0.72rem', fontWeight: 500 }}
            >
              {item.slot}
            </Typography>
          ))}
        </Box>

        {/* Bottom-Right Spacer */}
        <Box />
      </Box>
    </Paper>
  );
}