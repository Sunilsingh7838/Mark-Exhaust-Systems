import React from 'react';
import { Box, Card, CardContent, Grid, Grow, Stack, Typography } from '@mui/material';
import TrackChangesIcon from '@mui/icons-material/TrackChanges';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import PercentIcon from '@mui/icons-material/Percent';
import QueryStatsIcon from '@mui/icons-material/QueryStats';
import FactoryOutlinedIcon from '@mui/icons-material/FactoryOutlined';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';

const ICON_MAP = {
  target: <TrackChangesIcon sx={{ fontSize: 24, color: '#ffffff' }} />,
  inventory: <Inventory2OutlinedIcon sx={{ fontSize: 24, color: '#ffffff' }} />,
  check: <TaskAltIcon sx={{ fontSize: 24, color: '#ffffff' }} />,
  close: <HighlightOffIcon sx={{ fontSize: 24, color: '#ffffff' }} />,
  percent: <PercentIcon sx={{ fontSize: 24, color: '#ffffff' }} />,
  oee: <QueryStatsIcon sx={{ fontSize: 24, color: '#ffffff' }} />,
  factory: <FactoryOutlinedIcon sx={{ fontSize: 24, color: '#ffffff' }} />,
  warning: <WarningAmberRoundedIcon sx={{ fontSize: 24, color: '#ffffff' }} />,
};

export default function KpiCardsGrid({ cards }) {
  return (
    <Grid container spacing={{ xs: 1.5, sm: 2 }} sx={{ mb: 2.5 }}>
      {cards.map((card, index) => (
        <Grid key={card.id} size={{ xs: 12, sm: 6, md: 3 }}>
          <Grow in timeout={300 + index * 90}>
            <Card
              elevation={0}
              sx={{
                background: card.gradient,
                border: '1px solid rgba(255, 255, 255, 0.16)',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.25)',
                height: '100%',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: '0 12px 26px rgba(0, 0, 0, 0.35)',
                },
              }}
            >
              <CardContent
                sx={{
                  p: { xs: 2, sm: 2.25 },
                  '&:last-child': { pb: { xs: 2, sm: 2.25 } },
                }}
              >
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '50%',
                      bgcolor: card.iconBg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {ICON_MAP[card.iconType]}
                  </Box>

                  <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'rgba(255, 255, 255, 0.92)',
                        fontWeight: 600,
                        fontSize: '0.84rem',
                        lineHeight: 1.25,
                      }}
                    >
                      {card.title}
                    </Typography>

                    <Typography
                      variant="h4"
                      sx={{
                        color: '#ffffff',
                        fontWeight: 800,
                        fontSize: { xs: '1.55rem', sm: '1.75rem' },
                        lineHeight: 1.2,
                        my: 0.35,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {card.value}
                    </Typography>

                    <Typography
                      variant="caption"
                      sx={{
                        color: 'rgba(255, 255, 255, 0.85)',
                        fontWeight: 500,
                        display: 'block',
                        fontSize: '0.75rem',
                      }}
                    >
                      {card.subtitle}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grow>
        </Grid>
      ))}
    </Grid>
  );
}
