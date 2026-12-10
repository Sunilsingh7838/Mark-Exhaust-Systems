// import React from 'react';
// import { Box, Paper, Stack, Typography } from '@mui/material';

// const CHART_MAX = 1000;
// const TICKS = [1000, 800, 600, 400, 200, 0];

// export default function ProductionLineComparisonCard({ data }) {
//   return (
//     <Paper sx={{ p: { xs: 2, sm: 2.5 }, height: '100%' }}>
//       <Stack
//         direction={{ xs: 'column', sm: 'row' }}
//         justifyContent="space-between"
//         alignItems={{ xs: 'flex-start', sm: 'center' }}
//         spacing={1}
//         mb={2}
//       >
//         <Typography variant="subtitle1" color="text.primary">
//           Target vs Actual (Line-wise)
//         </Typography>
//         <Stack direction="row" spacing={2}>
//           {[
//             { label: 'Target', color: '#64748b' },
//             { label: 'Actual', color: '#0ea5e9' },
//           ].map((item) => (
//             <Stack key={item.label} direction="row" spacing={0.75} alignItems="center">
//               <Box sx={{ width: 10, height: 10, borderRadius: 0.5, bgcolor: item.color }} />
//               <Typography variant="caption" color="text.secondary">
//                 {item.label}
//               </Typography>
//             </Stack>
//           ))}
//         </Stack>
//       </Stack>

//       <Box sx={{ pt: 2 }}>
//         <Box sx={{ display: 'flex', height: 155 }}>
//           <Stack justifyContent="space-between" sx={{ pr: 1, textAlign: 'right', minWidth: 36 }}>
//             {TICKS.map((tick) => (
//               <Typography key={tick} variant="caption" sx={{ color: '#94a3b8', fontSize: '0.68rem' }}>
//                 {tick.toLocaleString()}
//               </Typography>
//             ))}
//           </Stack>

//           <Box sx={{ flexGrow: 1, minWidth: 0, position: 'relative' }}>
//             <Box sx={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
//               {TICKS.map((tick, index) => (
//                 <Box
//                   key={tick}
//                   sx={{
//                     position: 'absolute',
//                     left: 0,
//                     right: 0,
//                     top: `${(index / (TICKS.length - 1)) * 100}%`,
//                     borderTop: '1px dashed rgba(148, 163, 184, 0.2)',
//                   }}
//                 />
//               ))}
//             </Box>

//             <Box
//               sx={{
//                 position: 'absolute',
//                 inset: 0,
//                 display: 'grid',
//                 gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))`,
//                 alignItems: 'flex-end',
//                 px: { xs: 0.5, sm: 1 },
//               }}
//             >
//               {data.map((item) => (
//                 <Stack
//                   key={item.line}
//                   direction="row"
//                   alignItems="flex-end"
//                   justifyContent="center"
//                   spacing={{ xs: 0.5, sm: 1 }}
//                   sx={{ height: '100%', position: 'relative' }}
//                 >
//                   {[
//                     { label: 'Target', value: item.target, color: '#64748b' },
//                     { label: 'Actual', value: item.actual, color: '#0ea5e9' },
//                   ].map((bar) => (
//                     <Box
//                       key={bar.label}
//                       title={`${item.line} ${bar.label}: ${bar.value}`}
//                       sx={{
//                         width: { xs: 14, sm: 22 },
//                         height: `${Math.min((bar.value / CHART_MAX) * 100, 100)}%`,
//                         minHeight: 3,
//                         bgcolor: bar.color,
//                         borderRadius: '4px 4px 0 0',
//                         position: 'relative',
//                       }}
//                     >
//                       <Typography
//                         variant="caption"
//                         sx={{
//                           position: 'absolute',
//                           top: -19,
//                           left: '50%',
//                           transform: 'translateX(-50%)',
//                           color: '#e2e8f0',
//                           fontSize: { xs: '0.62rem', sm: '0.68rem' },
//                           lineHeight: 1,
//                           whiteSpace: 'nowrap',
//                         }}
//                       >
//                         {bar.value}
//                       </Typography>
//                     </Box>
//                   ))}
//                 </Stack>
//               ))}
//             </Box>
//           </Box>
//         </Box>
//         <Box
//           sx={{
//             display: 'grid',
//             gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))`,
//             ml: '36px',
//             textAlign: 'center',
//           }}
//         >
//           {data.map((item, index) => (
//             <Typography key={item.line} variant="caption" color="text.secondary">
//               W{index + 1}
//             </Typography>
//           ))}
//         </Box>
//       </Box>
//     </Paper>
//   );
// }

import React from 'react';
import { Box, Paper, Stack, Typography } from '@mui/material';

const CHART_MAX = 1000;
const TICKS = [1000, 800, 600, 400, 200, 0];
const PLOT_HEIGHT = 160;

export default function ProductionLineComparisonCard({ data = [] }) {
  return (
    <Paper sx={{ p: { xs: 2, sm: 2.5 }, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={1}
        mb={2}
      >
        <Typography variant="subtitle1" fontWeight={600} color="text.primary">
          Target vs Actual (Line-wise)
        </Typography>
        <Stack direction="row" spacing={2}>
          {[
            { label: 'Target', color: '#64748b' },
            { label: 'Actual', color: '#0ea5e9' },
          ].map((item) => (
            <Stack key={item.label} direction="row" spacing={0.75} alignItems="center">
              <Box sx={{ width: 10, height: 10, borderRadius: 0.5, bgcolor: item.color }} />
              <Typography variant="caption" color="text.secondary">
                {item.label}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Stack>

      {/* Main Chart Grid */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: '44px 1fr',
          gridTemplateRows: `${PLOT_HEIGHT}px auto`,
          pt: 2.5,
          flexGrow: 1,
        }}
      >
        {/* Left Y Axis */}
        <Box sx={{ position: 'relative', pr: 1 }}>
          {TICKS.map((tick, index) => (
            <Typography
              key={tick}
              variant="caption"
              sx={{
                position: 'absolute',
                right: 8,
                top: `${(index / (TICKS.length - 1)) * 100}%`,
                transform: 'translateY(-50%)',
                color: '#94a3b8',
                fontSize: '0.68rem',
                lineHeight: 1,
              }}
            >
              {tick.toLocaleString()}
            </Typography>
          ))}
        </Box>

        {/* Plot Area (Explicit pixel height so percentage bar heights work reliably) */}
        <Box sx={{ position: 'relative', height: PLOT_HEIGHT }}>
          {/* Horizontal Grid Lines */}
          <Box sx={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            {TICKS.map((tick, index) => (
              <Box
                key={tick}
                sx={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: `${(index / (TICKS.length - 1)) * 100}%`,
                  borderTop:
                    index === TICKS.length - 1
                      ? '1px solid rgba(148, 163, 184, 0.35)'
                      : '1px dashed rgba(148, 163, 184, 0.2)',
                }}
              />
            ))}
          </Box>

          {/* Grouped Bars */}
          <Box
            sx={{
              position: 'relative',
              height: '100%',
              display: 'grid',
              gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))`,
              px: { xs: 0.5, sm: 1 },
            }}
          >
            {data.map((item) => (
              <Box
                key={item.line}
                sx={{
                  height: '100%',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  gap: { xs: 0.5, sm: 1 },
                }}
              >
                {[
                  { label: 'Target', value: item.target, color: '#64748b' },
                  { label: 'Actual', value: item.actual, color: '#0ea5e9' },
                ].map((bar) => {
                  const pct = Math.max(0, Math.min((bar.value / CHART_MAX) * 100, 100));
                  const barHeightPx = Math.max((pct / 100) * PLOT_HEIGHT, bar.value > 0 ? 3 : 0);

                  return (
                    <Box
                      key={bar.label}
                      title={`${item.line} ${bar.label}: ${bar.value}`}
                      sx={{
                        width: { xs: 14, sm: 22 },
                        height: `${barHeightPx}px`,
                        bgcolor: bar.color,
                        borderRadius: '4px 4px 0 0',
                        position: 'relative',
                        transition: 'height 0.4s ease',
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          position: 'absolute',
                          top: -17,
                          left: '50%',
                          transform: 'translateX(-50%)',
                          color: '#e2e8f0',
                          fontSize: { xs: '0.62rem', sm: '0.68rem' },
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
        </Box>

        {/* Bottom-Left Spacer */}
        <Box />

        {/* X Axis Labels */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))`,
            px: { xs: 0.5, sm: 1 },
            pt: 1,
            textAlign: 'center',
          }}
        >
          {data.map((item, index) => (
            <Typography key={item.line} variant="caption" color="text.secondary">
              {item.line || `W${index + 1}`}
            </Typography>
          ))}
        </Box>
      </Box>
    </Paper>
  );
}