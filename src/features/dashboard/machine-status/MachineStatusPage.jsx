import React from 'react';
import { Grid } from '@mui/material';
import DataTableCard from '../DataTableCard';
import KpiCardsGrid from '../KpiCardsGrid';
import MachineStatusCard from '../MachineStatusCard';
import OperationalTabLayout from '../OperationalTabLayout';

const MACHINE_COLUMNS = [
  { key: 'machine', label: 'Machine' },
  { key: 'status', label: 'Status' },
  { key: 'runTime', label: 'Run Time (min)', align: 'right' },
  { key: 'idleTime', label: 'Idle Time (min)', align: 'right' },
  { key: 'breakdownTime', label: 'Breakdown (min)', align: 'right' },
];

export default function MachineStatusPage() {
  return (
    <OperationalTabLayout
      title="Machine Status"
      description="Live machine availability and operating status."
      moduleId="machine-status"
    >
      {(summary) => {
        const cards = summary.kpis.filter((card) => ['running', 'breakdown'].includes(card.id));

        return (
          <>
            <KpiCardsGrid cards={cards} />
            <Grid container spacing={{ xs: 1.5, sm: 2 }}>
              <Grid size={{ xs: 12, md: 5 }}>
                <MachineStatusCard data={summary.machines} />
              </Grid>
              <Grid size={{ xs: 12, md: 7 }}>
                <DataTableCard
                  title="Machine Status Details"
                  columns={MACHINE_COLUMNS}
                  rows={summary.machineDetails}
                  rowKey="machine"
                />
              </Grid>
            </Grid>
          </>
        );
      }}
    </OperationalTabLayout>
  );
}
