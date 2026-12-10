import React from 'react';
import { Box, Button, Chip, Paper, Stack, Typography } from '@mui/material';
import ConstructionIcon from '@mui/icons-material/Construction';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function ComingSoonPage({ moduleTitle, onBackToDashboard }) {
  return (
    <Box
      sx={{
        minHeight: 'calc(100vh - 140px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Paper
        sx={{
          maxWidth: 480,
          width: '100%',
          p: { xs: 3, sm: 4.5 },
          textAlign: 'center',
          borderRadius: 3,
        }}
      >
        <Stack spacing={2.5} alignItems="center">
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: 'rgba(14, 165, 233, 0.14)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
            }}
          >
            <ConstructionIcon sx={{ fontSize: 32, color: '#38bdf8' }} />
          </Box>

          <Chip
            label="Module Under Integration"
            size="small"
            sx={{
              bgcolor: 'rgba(16, 185, 129, 0.15)',
              color: '#34d399',
              fontWeight: 600,
            }}
          />

          <Typography variant="h5" color="text.primary">
            {moduleTitle} Module
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
            Telemetry connectors and PLC data pipelines for <strong>{moduleTitle}</strong> are scheduled for the next rollout phase. Return to the main dashboard for live shift metrics.
          </Typography>

          <Button
            variant="contained"
            startIcon={<ArrowBackIcon />}
            onClick={onBackToDashboard}
            sx={{
              mt: 1,
              textTransform: 'none',
              fontWeight: 600,
              px: 3,
            }}
          >
            Back to Dashboard
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
