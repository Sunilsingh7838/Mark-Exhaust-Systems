import React, { useEffect, useState } from 'react';
import { Box, Chip, LinearProgress, Paper, Stack, Typography } from '@mui/material';
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing';
import SpeedIcon from '@mui/icons-material/Speed';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';

export default function OeeAnalysisCard({ data }) {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(data.overall);
    }, 120);
    return () => clearTimeout(timer);
  }, [data.overall]);

  // Semi-circle arc geometry
  const radius = 84;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference - (animatedValue / 100) * circumference;

  const metrics = [
    {
      label: 'Availability',
      value: animatedValue ? data.availability : 0,
      display: `${data.availability}%`,
      color: '#0ea5e9',
      chipBg: 'rgba(14, 165, 233, 0.16)',
      chipColor: '#38bdf8',
      icon: <PrecisionManufacturingIcon sx={{ fontSize: 16, color: '#38bdf8' }} />,
    },
    {
      label: 'Performance',
      value: animatedValue ? data.performance : 0,
      display: `${data.performance}%`,
      color: '#10b981',
      chipBg: 'rgba(16, 185, 129, 0.16)',
      chipColor: '#34d399',
      icon: <SpeedIcon sx={{ fontSize: 16, color: '#34d399' }} />,
    },
    {
      label: 'Quality',
      value: animatedValue ? data.quality : 0,
      display: `${data.quality}%`,
      color: '#8b5cf6',
      chipBg: 'rgba(139, 92, 246, 0.16)',
      chipColor: '#a78bfa',
      icon: <VerifiedUserIcon sx={{ fontSize: 16, color: '#a78bfa' }} />,
    },
  ];

  return (
    <Paper sx={{ p: { xs: 2, sm: 2.5 }, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Typography variant="subtitle1" color="text.primary" mb={2}>
        OEE Analysis (Today)
      </Typography>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2.5}
        alignItems="center"
        justifyContent="space-between"
        sx={{ flexGrow: 1 }}
      >
        {/* Left: Smooth Semi-Circular Gauge */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 195 }}>
          <Box sx={{ position: 'relative', width: 200, height: 112 }}>
            <svg width="200" height="112" viewBox="0 0 200 112">
              <defs>
                <linearGradient id="oeeGaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="45%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
              {/* Background Track */}
              <path
                d="M 16 100 A 84 84 0 0 1 184 100"
                fill="none"
                stroke="rgba(148, 163, 184, 0.16)"
                strokeWidth="16"
                strokeLinecap="round"
              />
              {/* Animated Foreground Arc */}
              <path
                d="M 16 100 A 84 84 0 0 1 184 100"
                fill="none"
                stroke="url(#oeeGaugeGrad)"
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                style={{
                  transition: 'stroke-dashoffset 1s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </svg>

            <Box
              sx={{
                position: 'absolute',
                bottom: 6,
                left: 0,
                right: 0,
                textAlign: 'center',
              }}
            >
              <Typography variant="h4" fontWeight={800} color="text.primary" lineHeight={1.1}>
                {data.overall}%
              </Typography>
              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                OEE Score
              </Typography>
            </Box>
          </Box>

          <Stack direction="row" justifyContent="space-between" sx={{ width: 184, mt: 0.5 }}>
            <Typography variant="caption" color="text.secondary" fontSize="0.7rem">
              0%
            </Typography>
            <Typography variant="caption" color="text.secondary" fontSize="0.7rem">
              Target 85%
            </Typography>
            <Typography variant="caption" color="text.secondary" fontSize="0.7rem">
              100%
            </Typography>
          </Stack>
        </Box>

        {/* Right: MUI LinearProgress Breakdown */}
        <Stack spacing={1.8} sx={{ flexGrow: 1, width: '100%' }}>
          {metrics.map((m) => (
            <Box key={m.label}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={0.6}>
                <Stack direction="row" spacing={1} alignItems="center">
                  {m.icon}
                  <Typography variant="body2" fontWeight={600} color="text.primary">
                    {m.label}
                  </Typography>
                </Stack>
                <Chip
                  label={m.display}
                  size="small"
                  sx={{
                    height: 22,
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    bgcolor: m.chipBg,
                    color: m.chipColor,
                  }}
                />
              </Stack>
              <LinearProgress
                variant="determinate"
                value={m.value}
                sx={{
                  height: 7,
                  borderRadius: 999,
                  bgcolor: 'rgba(148, 163, 184, 0.14)',
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 999,
                    bgcolor: m.color,
                    transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
                  },
                }}
              />
            </Box>
          ))}
        </Stack>
      </Stack>

      <Box
        sx={{
          mt: 2,
          pt: 1.25,
          borderTop: '1px solid rgba(148, 163, 184, 0.12)',
          textAlign: 'center',
        }}
      >
        <Typography variant="caption" sx={{ color: '#94a3b8' }}>
          <Box component="span" sx={{ color: '#f59e0b', fontWeight: 700 }}>
            OEE
          </Box>{' '}
          = Availability × Performance × Quality
        </Typography>
      </Box>
    </Paper>
  );
}
