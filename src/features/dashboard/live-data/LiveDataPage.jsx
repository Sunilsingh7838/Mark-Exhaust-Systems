import React from 'react';
import { Box, Card, CardContent, Grid, Stack, Typography } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import FactoryOutlinedIcon from '@mui/icons-material/FactoryOutlined';
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import LayersIcon from '@mui/icons-material/Layers';
import TimerOutlinedIcon from '@mui/icons-material/TimerOutlined';
import BoltIcon from '@mui/icons-material/Bolt';
import PowerIcon from '@mui/icons-material/Power';
import DataTableCard from '../DataTableCard';
import { LIVE_DATA_CARDS, LIVE_MACHINE_INFO_CARDS, LIVE_PRODUCTION_LOG } from '../../../data/dashboardData';

const CARD_ICONS = {
  settings: SettingsIcon,
  plant: FactoryOutlinedIcon,
  machine: PrecisionManufacturingIcon,
  machineId: LocalOfferIcon,
  production: LayersIcon,
  cycle: TimerOutlinedIcon,
  current: BoltIcon,
  voltage: PowerIcon,
};

const PRODUCTION_LOG_COLUMNS = [
  { key: 'time', label: 'Time' },
  { key: 'status', label: 'Status' },
  { key: 'count', label: 'Count (pcs)', align: 'right' },
  { key: 'cycleTime', label: 'Cycle Time (sec)', align: 'right' },
  { key: 'downTime', label: 'Machine Down Time', align: 'right' },
  { key: 'current', label: 'Current (A)', align: 'right' },
  { key: 'voltage', label: 'Voltage (V)', align: 'right' },
];

function LiveDataCard({ card }) {
  const Icon = CARD_ICONS[card.icon];

  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        background: 'linear-gradient(145deg, rgba(15, 39, 67, 0.96), rgba(8, 24, 43, 0.98))',
        border: `1px solid ${card.color}`,
        boxShadow: `0 0 16px ${card.color}18`,
      }}
    >
      <CardContent sx={{ p: { xs: 1.5, sm: 1.75 }, '&:last-child': { pb: { xs: 1.5, sm: 1.75 } } }}>
        <Stack direction="row" alignItems="center" spacing={{ xs: 1, sm: 1.25 }}>
          <Icon sx={{ color: card.color, fontSize: { xs: 32, sm: 36 }, flexShrink: 0 }} />
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ color: '#dbeafe', fontSize: '0.8rem', fontWeight: 600, lineHeight: 1.3 }}>
              {card.title}
            </Typography>
            <Typography
              component="div"
              sx={{
                mt: 0.35,
                color: card.color,
                fontSize: card.id === 'machine-status'
                  ? { xs: '1.2rem', sm: '1.4rem' }
                  : { xs: '1.35rem', sm: '1.55rem' },
                fontWeight: 800,
                lineHeight: 1.2,
                whiteSpace: 'nowrap',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {card.value}
              {card.unit && (
                <Box component="span" sx={{ ml: 0.6, color: '#f8fafc', fontSize: '0.72em', fontWeight: 700 }}>
                  {card.unit}
                </Box>
              )}
            </Typography>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default function LiveDataPage() {
  return (
    <Box>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        justifyContent="space-between"
        spacing={1}
        sx={{ mb: 2.5 }}
      >
        <Box>
          <Typography variant="h5" fontWeight={800} color="text.primary">
            Live Data
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Current machine readings and production log for this shift.
          </Typography>
        </Box>
        {/* <Chip
          icon={<Box className="live-indicator-dot" sx={{ width: 9, height: 9, borderRadius: '50%', bgcolor: '#10b981', ml: 1 }} />}
          label="Live Data"
          size="small"
          sx={{
            height: 32,
            color: '#34d399',
            bgcolor: 'rgba(16, 185, 129, 0.12)',
            border: '1px solid rgba(16, 185, 129, 0.35)',
            fontWeight: 700,
          }}
        /> */}
      </Stack>

      <Grid container spacing={{ xs: 1.5, sm: 2 }} sx={{ mb: 1 }}>
        {LIVE_MACHINE_INFO_CARDS.map((card) => (
          <Grid key={card.id} size={{ xs: 12, sm: 6, lg: 4 }}>
            <LiveDataCard card={card} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={{ xs: 1.5, sm: 2 }} sx={{ mb: 2.5 }}>
        {LIVE_DATA_CARDS.map((card) => (
          <Grid key={card.id} size={{ xs: 12, sm: 6, lg: 'auto' }} sx={{ flexGrow: 1, flexBasis: { lg: '18%' } }}>
            <LiveDataCard card={card} />
          </Grid>
        ))}
      </Grid>

      <DataTableCard
        title="Production Log (Shift)"
        columns={PRODUCTION_LOG_COLUMNS}
        rows={LIVE_PRODUCTION_LOG}
        rowKey="time"
      />
    </Box>
  );
}
