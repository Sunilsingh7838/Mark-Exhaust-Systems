import React from 'react';
import { Box, Paper, Stack, Typography } from '@mui/material';
import AnimatedDonutChart from './AnimatedDonutChart';

export default function MachineStatusCard({ data }) {
  const segments = data.map((item) => ({
    label: item.label,
    value: item.count,
    color: item.color,
  }));

  const totalMachines = data.reduce((acc, item) => acc + item.count, 0);

  return (
    <Paper sx={{ p: { xs: 2, sm: 2.5 }, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Typography variant="subtitle1" color="text.primary" mb={2}>
        Machine Status
      </Typography>

      <Stack
        direction={{ xs: 'column', sm: 'row', lg: 'column', xl: 'row' }}
        spacing={2.5}
        alignItems="center"
        justifyContent="center"
        sx={{ flexGrow: 1 }}
      >
        <AnimatedDonutChart
          segments={segments}
          centerValue={totalMachines}
          centerLabel="Machines"
          size={152}
          strokeWidth={22}
        />

        <Stack spacing={1.25} sx={{ width: '100%', maxWidth: 210 }}>
          {data.map((item) => (
            <Stack
              key={item.label}
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              spacing={1.5}
              sx={{
                px: 1.25,
                py: 0.75,
                borderRadius: 1.5,
                bgcolor: 'rgba(15, 39, 71, 0.5)',
                border: '1px solid rgba(148, 163, 184, 0.1)',
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center">
                <Box
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    bgcolor: item.color,
                  }}
                />
                <Typography variant="body2" color="text.primary" fontWeight={500}>
                  {item.label}
                </Typography>
              </Stack>

              <Typography
                variant="body2"
                fontWeight={700}
                color="text.primary"
                sx={{ ml: 1, minWidth: 18, textAlign: 'right', flexShrink: 0 }}
              >
                {item.count}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Stack>
    </Paper>
  );
}
