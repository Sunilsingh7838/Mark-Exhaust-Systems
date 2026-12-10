import React from 'react';
import { Grid } from '@mui/material';
import DataTableCard from '../DataTableCard';
import KpiCardsGrid from '../KpiCardsGrid';
import OperationalTabLayout from '../OperationalTabLayout';
import TopRejectionCard from '../TopRejectionCard';

const QUALITY_COLUMNS = [
  { key: 'date', label: 'Date' },
  { key: 'line', label: 'Line' },
  { key: 'partNo', label: 'Part No.' },
  { key: 'defectType', label: 'Defect Type' },
  { key: 'rejectQty', label: 'Reject Qty', align: 'right' },
  { key: 'rejectionPct', label: 'Rejection %', align: 'right' },
];

export default function QualityPage() {
  return (
    <OperationalTabLayout
      title="Quality"
      description="Good output, rejection trends, and defect details."
      moduleId="quality"
    >
      {(summary) => {
        const cards = [
          ...summary.kpis.filter((card) =>
            ['ok-qty', 'reject-qty', 'rejection-pct'].includes(card.id),
          ),
          summary.qualityPpmKpi,
        ];

        return (
          <>
            <KpiCardsGrid cards={cards} />
            <Grid container spacing={{ xs: 1.5, sm: 2 }}>
              <Grid size={{ xs: 12, md: 5 }}>
                <TopRejectionCard data={summary.rejections} />
              </Grid>
              <Grid size={{ xs: 12, md: 7 }}>
                <DataTableCard
                  title="Quality / Rejection Details"
                  columns={QUALITY_COLUMNS}
                  rows={summary.qualityDetails}
                  rowKey="defectType"
                />
              </Grid>
            </Grid>
          </>
        );
      }}
    </OperationalTabLayout>
  );
}
