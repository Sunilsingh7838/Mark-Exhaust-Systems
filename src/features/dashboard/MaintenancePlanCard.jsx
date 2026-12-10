
import React from 'react';
import { Box, Paper, Stack, Typography } from '@mui/material';

const CHART_HEIGHT = 125;

export default function MaintenancePlanCard({ data = [] }) {
  const maxValue = Math.max(
    ...data.flatMap((item) => [item.plan ?? 0, item.completed ?? 0]),
    1
  );

  return (
    <Paper sx={{ p: { xs: 2, sm: 2.5 }, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Typography variant="subtitle1" fontWeight={600} color="text.primary" mb={2}>
        PM Plan vs Completed
      </Typography>

      {/* Plot + X-Axis Container */}
      <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'center' }}>
        <Box sx={{ position: 'relative', height: CHART_HEIGHT + 45 }}>
          {/* Horizontal Dashed Grid Lines (aligned to top of bars and bottom baseline) */}
          <Box
            sx={{
              position: 'absolute',
              top: 20,
              left: 0,
              right: 0,
              height: CHART_HEIGHT,
              pointerEvents: 'none',
            }}
          >
            {[0, 1, 2, 3].map((line) => (
              <Box
                key={line}
                sx={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: `${(line / 3) * 100}%`,
                  borderTop:
                    line === 3
                      ? '1px solid rgba(148, 163, 184, 0.3)'
                      : '1px dashed rgba(148, 163, 184, 0.18)',
                }}
              />
            ))}
          </Box>

          {/* Grouped Bars Grid (Matches X-Axis grid 1:1) */}
          <Box
            sx={{
              position: 'absolute',
              top: 20,
              left: 0,
              right: 0,
              height: CHART_HEIGHT,
              display: 'grid',
              gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))`,
            }}
          >
            {data.map((item) => (
              <Box
                key={item.week}
                sx={{
                  height: '100%',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  gap: 0.75,
                }}
              >
                {[
                  { label: 'Plan', value: item.plan ?? 0, color: '#64748b' },
                  { label: 'Completed', value: item.completed ?? 0, color: '#10b981' },
                ].map((bar) => {
                  const barHeightPx =
                    bar.value > 0
                      ? Math.max((bar.value / maxValue) * CHART_HEIGHT, 4)
                      : 0;

                  return (
                    <Box
                      key={bar.label}
                      title={`${item.week} ${bar.label}: ${bar.value}`}
                      sx={{
                        width: { xs: 20, sm: 28 },
                        height: `${barHeightPx}px`,
                        borderRadius: '4px 4px 0 0',
                        bgcolor: bar.color,
                        position: 'relative',
                        transition: 'height 0.35s ease',
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          position: 'absolute',
                          top: -18,
                          left: '50%',
                          transform: 'translateX(-50%)',
                          color: '#cbd5e1',
                          fontSize: '0.7rem',
                          lineHeight: 1,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {bar.value}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            ))}
          </Box>

          {/* X-Axis Labels (Identical grid columns as bars) */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              display: 'grid',
              gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))`,
              textAlign: 'center',
            }}
          >
            {data.map((item) => (
              <Typography key={item.week} variant="caption" color="text.secondary">
                {item.week}
              </Typography>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Legend */}
      <Stack direction="row" spacing={2} justifyContent="center" mt={2}>
        {[
          { label: 'Plan', color: '#64748b' },
          { label: 'Completed', color: '#10b981' },
        ].map((item) => (
          <Stack key={item.label} direction="row" spacing={0.75} alignItems="center">
            <Box sx={{ width: 10, height: 10, borderRadius: 0.5, bgcolor: item.color }} />
            <Typography variant="caption" color="text.secondary">
              {item.label}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Paper>
  );
}