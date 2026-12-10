import React from 'react';
import { Box, Paper, Stack, Typography } from '@mui/material';
import AnimatedDonutChart from './AnimatedDonutChart';

export default function DowntimeAnalysisCard({ data }) {
  const segments = data.map((item) => ({
    label: item.reason,
    value: item.minutes,
    color: item.color,
  }));

  const totalMinutes = data.reduce((acc, item) => acc + item.minutes, 0);

  return (
    <Paper sx={{ p: { xs: 2, sm: 2.5 }, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Typography variant="subtitle1" color="text.primary" mb={2}>
        Downtime Analysis (Today)
      </Typography>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2.5}
        alignItems="center"
        justifyContent="space-between"
        sx={{ flexGrow: 1 }}
      >
        <AnimatedDonutChart
          segments={segments}
          centerValue={totalMinutes}
          centerLabel="Min Total"
          unitSuffix=" min"
          size={154}
          strokeWidth={22}
        />

        <Stack spacing={1} sx={{ flexGrow: 1, width: '100%' }}>
          {data.map((item) => (
            <Stack
              key={item.reason}
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              spacing={1}
              sx={{
                py: 0.45,
                px: 1,
                borderRadius: 1,
                '&:hover': {
                  bgcolor: 'rgba(148, 163, 184, 0.08)',
                },
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center" sx={{ minWidth: 0 }}>
                <Box
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: 0.5,
                    bgcolor: item.color,
                    flexShrink: 0,
                  }}
                />
                <Typography variant="body2" color="text.primary" noWrap>
                  {item.reason}
                </Typography>
              </Stack>

              <Typography
                variant="body2"
                fontWeight={700}
                color="text.secondary"
                sx={{ whiteSpace: 'nowrap', ml: 1 }}
              >
                {item.minutes} min
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Stack>
    </Paper>
  );
}
