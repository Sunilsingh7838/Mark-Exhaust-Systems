// import React, { useMemo } from 'react';
// import { Card, CardContent, Typography, Box } from '@mui/material';
// import {
//   ResponsiveContainer,
//   ComposedChart,
//   Bar,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
// } from 'recharts';

// export default function HourlyProductionChart({ data = [] }) {
//   const chartData = useMemo(() => {
//     let runningTotal = 0;
//     return data.map((item) => {
//       const actual = Number(item.actual ?? 0);
//       const target = Number(item.target ?? 0);
//       runningTotal += actual;
//       return {
//         ...item,
//         slot: item.slot ?? item.hour ?? item.label,
//         actual,
//         target,
//         cumulative: item.cumulative ?? runningTotal,
//       };
//     });
//   }, [data]);

//   return (
//     <Card
//       sx={{
//         bgcolor: '#0b1622',
//         border: '1px solid rgba(255,255,255,0.08)',
//         borderRadius: 2,
//         height: '100%',
//       }}
//     >
//       <CardContent sx={{ height: 320, display: 'flex', flexDirection: 'column' }}>
//         <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
//           Hourly Production (Today)
//         </Typography>

//         <Box sx={{ flex: 1, minHeight: 0 }}>
//           <ResponsiveContainer width="100%" height="100%">
//             <ComposedChart
//               data={chartData}
//               margin={{ top: 12, right: 16, left: 4, bottom: 4 }}
//             >
//               <CartesianGrid
//                 stroke="rgba(255,255,255,0.12)"
//                 strokeDasharray="3 3"
//                 vertical={false}
//               />
//               <XAxis
//                 dataKey="slot"
//                 tick={{ fill: '#9fb3c8', fontSize: 12 }}
//                 axisLine={{ stroke: 'rgba(255,255,255,0.15)' }}
//                 tickLine={false}
//               />
//               <YAxis
//                 yAxisId="hourly"
//                 domain={[0, 1000]}
//                 ticks={[0, 250, 500, 750, 1000]}
//                 tick={{ fill: '#9fb3c8', fontSize: 12 }}
//                 axisLine={false}
//                 tickLine={false}
//                 width={42}
//               />
//               <YAxis
//                 yAxisId="cumulative"
//                 orientation="right"
//                 domain={[0, 6000]}
//                 ticks={[0, 1500, 3000, 4500, 6000]}
//                 tick={{ fill: '#9fb3c8', fontSize: 12 }}
//                 axisLine={false}
//                 tickLine={false}
//                 width={48}
//               />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: '#102030',
//                   border: '1px solid rgba(255,255,255,0.15)',
//                   borderRadius: 8,
//                 }}
//               />
//               <Legend
//                 verticalAlign="top"
//                 align="right"
//                 wrapperStyle={{ paddingBottom: 8, fontSize: 12 }}
//               />
//               <Bar
//                 yAxisId="hourly"
//                 dataKey="actual"
//                 name="Actual"
//                 fill="#0ea5e9"
//                 radius={[4, 4, 0, 0]}
//                 barSize={22}
//               />
//               <Bar
//                 yAxisId="hourly"
//                 dataKey="target"
//                 name="Target"
//                 fill="#475569"
//                 radius={[4, 4, 0, 0]}
//                 barSize={22}
//               />
//               <Line
//                 yAxisId="cumulative"
//                 type="monotone"
//                 dataKey="cumulative"
//                 name="Cumulative"
//                 stroke="#facc15"
//                 strokeWidth={2.5}
//                 dot={{ r: 4, fill: '#0b1622', stroke: '#facc15', strokeWidth: 2 }}
//               />
//             </ComposedChart>
//           </ResponsiveContainer>
//         </Box>
//       </CardContent>
//     </Card>
//   );
// }

import React, { useEffect, useState } from "react";

import { Box, CircularProgress, Fade, Grid, Typography } from "@mui/material";

import { dashboardApi } from "../../../data/dashboardData";

import KpiCardsGrid from "../KpiCardsGrid";

import HourlyProductionChart from "../HourlyProductionChart";

import OeeAnalysisCard from "../OeeAnalysisCard";

import MachineStatusCard from "../MachineStatusCard";

import ShiftSummaryCard from "../ShiftSummaryCard";

import DowntimeAnalysisCard from "../DowntimeAnalysisCard";

import TopRejectionCard from "../TopRejectionCard";

export default function DashboardPage() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    let active = true;

    dashboardApi.getSummary().then((res) => {
      if (active) {
        setSummary(res);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  if (!summary) {
    return (
      <Box
        sx={{
          minHeight: "60vh",

          display: "flex",

          alignItems: "center",

          justifyContent: "center",
        }}
      >
        <CircularProgress color="primary" />
      </Box>
    );
  }

  return (
    <Fade in timeout={400}>
      <Box>
        <Typography variant="h5" fontWeight={800} color="text.primary" sx={{ mb: 2.5 }}>
          Dashboard
        </Typography>

        <KpiCardsGrid cards={summary.kpis} />

        <Grid container spacing={{ xs: 1.5, sm: 2 }} sx={{ mb: 2.5 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <HourlyProductionChart data={summary.hourly} />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <OeeAnalysisCard data={summary.oee} />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <MachineStatusCard data={summary.machines} />
          </Grid>
        </Grid>

        <Grid container spacing={{ xs: 1.5, sm: 2 }}>
          <Grid size={12}>
            <ShiftSummaryCard
              rows={summary.shifts}
              totalRow={summary.shiftTotal}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <DowntimeAnalysisCard data={summary.downtime} />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TopRejectionCard data={summary.rejections} />
          </Grid>
        </Grid>
      </Box>
    </Fade>
  );
}
