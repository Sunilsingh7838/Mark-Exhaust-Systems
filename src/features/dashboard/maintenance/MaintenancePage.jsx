import React from 'react';
import { Grid } from '@mui/material';
import DataTableCard from '../DataTableCard';
import KpiCardsGrid from '../KpiCardsGrid';
import MaintenancePlanCard from '../MaintenancePlanCard';
import OperationalTabLayout from '../OperationalTabLayout';

const MAINTENANCE_COLUMNS = [
  { key: 'machine', label: 'Machine' },
  { key: 'pmType', label: 'PM Type' },
  { key: 'status', label: 'Status' },
  { key: 'startTime', label: 'Start Time' },
  { key: 'endTime', label: 'End Time' },
  { key: 'duration', label: 'Duration (min)', align: 'right' },
];

export default function MaintenancePage() {
  return (
    <OperationalTabLayout
      title="Maintenance"
      description="Preventive maintenance plans, jobs, and completion."
      moduleId="maintenance"
    >
      {(summary) => (
        <>
          <KpiCardsGrid cards={summary.maintenanceKpis} />
          <Grid container spacing={{ xs: 1.5, sm: 2 }}>
            <Grid size={{ xs: 12, lg: 7 }}>
              <DataTableCard
                title="Maintenance Summary"
                columns={MAINTENANCE_COLUMNS}
                rows={summary.maintenanceJobs}
                rowKey="machine"
              />
            </Grid>
            <Grid size={{ xs: 12, lg: 5 }}>
              <MaintenancePlanCard data={summary.maintenanceWeekly} />
            </Grid>
          </Grid>
        </>
      )}
    </OperationalTabLayout>
  );
}
