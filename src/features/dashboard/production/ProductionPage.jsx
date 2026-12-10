import React from 'react';
import { Grid } from '@mui/material';
import DataTableCard from '../DataTableCard';
import KpiCardsGrid from '../KpiCardsGrid';
import OperationalTabLayout from '../OperationalTabLayout';
import ProductionLineComparisonCard from '../ProductionLineComparisonCard';

const PRODUCTION_COLUMNS = [
  { key: 'date', label: 'Date' },
  { key: 'shift', label: 'Shift' },
  { key: 'line', label: 'Line' },
  { key: 'partNo', label: 'Part No.' },
  { key: 'target', label: 'Target', align: 'right' },
  { key: 'actual', label: 'Actual', align: 'right' },
  { key: 'okQty', label: 'OK Qty', align: 'right' },
  { key: 'rejectQty', label: 'Reject', align: 'right' },
];

export default function ProductionPage() {
  return (
    <OperationalTabLayout
      title="Production"
      description="Production output, line performance, and shift results."
      moduleId="production"
    >
      {(summary) => {
        const cards = summary.kpis.filter((card) =>
          ['today-target', 'actual-prod', 'ok-qty', 'reject-qty'].includes(card.id),
        );

        return (
          <>
            <KpiCardsGrid cards={cards} />
            <Grid container spacing={{ xs: 1.5, sm: 2 }} sx={{ mb: 2.5 }}>
              <Grid size={{ xs: 12, md: 5 }}>
                <ProductionLineComparisonCard data={summary.productionLines} />
              </Grid>
              <Grid size={{ xs: 12, md: 7 }}>
                <DataTableCard
                  title="Production Data (Line-wise)"
                  columns={PRODUCTION_COLUMNS}
                  rows={summary.productionLines}
                  rowKey="line"
                />
              </Grid>
            </Grid>
          </>
        );
      }}
    </OperationalTabLayout>
  );
}
