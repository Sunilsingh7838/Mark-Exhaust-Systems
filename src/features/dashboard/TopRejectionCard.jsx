import React, { useEffect, useState } from 'react';
import { Box, LinearProgress, Paper, Stack, Tooltip, Typography } from '@mui/material';

export default function TopRejectionCard({ data }) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimated(true);
    }, 120);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Paper sx={{ p: { xs: 2, sm: 2.5 }, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Typography variant="subtitle1" color="text.primary" mb={2}>
        Top Rejection Reasons
      </Typography>

      <Stack spacing={1.75} justifyContent="center" sx={{ flexGrow: 1 }}>
        {data.map((item, index) => (
          <Tooltip
            key={item.reason}
            arrow
            placement="top"
            title={`${item.reason}: ${item.count} rejected parts (${item.percentage}%)`}
          >
            <Box sx={{ cursor: 'pointer' }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={0.5}>
                <Typography variant="body2" fontWeight={600} color="text.primary">
                  {item.reason}
                </Typography>
                <Typography
                  variant="body2"
                  fontWeight={700}
                  sx={{ color: '#e2e8f0', fontVariantNumeric: 'tabular-nums' }}
                >
                  {item.percentage.toFixed(1)}%
                </Typography>
              </Stack>

              <LinearProgress
                variant="determinate"
                value={animated ? item.percentage : 0}
                sx={{
                  height: 8,
                  borderRadius: 999,
                  bgcolor: 'rgba(148, 163, 184, 0.14)',
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 999,
                    bgcolor: item.color,
                    transition: `transform 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${index * 85}ms`,
                  },
                }}
              />
            </Box>
          </Tooltip>
        ))}
      </Stack>
    </Paper>
  );
}
