import React from 'react';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

export default function ShiftSummaryCard({ rows, totalRow }) {
  return (
    <Paper sx={{ p: { xs: 2, sm: 2.5 }, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Typography variant="subtitle1" color="text.primary" mb={1.75}>
        Shift-wise Production Summary (Today)
      </Typography>

      <TableContainer sx={{ flexGrow: 1, overflowX: { xs: 'auto', sm: 'hidden' } }}>
        <Table size="small" sx={{ width: '100%', minWidth: { xs: 740, sm: '100%' }, tableLayout: 'fixed' }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ width: '22%' }}>Shift</TableCell>
              <TableCell align="right" sx={{ width: '11%' }}>Target</TableCell>
              <TableCell align="right" sx={{ width: '11%' }}>Actual</TableCell>
              <TableCell align="right" sx={{ width: '12%' }}>OK Qty</TableCell>
              <TableCell align="right" sx={{ width: '13%' }}>Reject Qty</TableCell>
              <TableCell align="right" sx={{ width: '16%' }}>Rejection %</TableCell>
              <TableCell align="right" sx={{ width: '10%' }}>OEE %</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.shift}
                hover
                sx={{
                  '&:hover': {
                    bgcolor: 'rgba(56, 189, 248, 0.06)',
                  },
                }}
              >
                <TableCell sx={{ fontWeight: 600, color: '#e2e8f0', overflowWrap: 'anywhere' }}>
                  {row.shift}
                </TableCell>
                <TableCell align="right">{row.target}</TableCell>
                <TableCell align="right">{row.actual}</TableCell>
                <TableCell align="right">{row.okQty}</TableCell>
                <TableCell align="right">{row.rejectQty}</TableCell>
                <TableCell align="right">{row.rejectionPct}</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600, color: '#34d399' }}>
                  {row.oeePct}
                </TableCell>
              </TableRow>
            ))}

            {/* Total Row */}
            <TableRow
              sx={{
                bgcolor: 'rgba(14, 165, 233, 0.14)',
                '& .MuiTableCell-root': {
                  fontWeight: 800,
                  color: '#38bdf8',
                  borderBottom: 'none',
                },
              }}
            >
              <TableCell>{totalRow.shift}</TableCell>
              <TableCell align="right">{totalRow.target}</TableCell>
              <TableCell align="right">{totalRow.actual}</TableCell>
              <TableCell align="right">{totalRow.okQty}</TableCell>
              <TableCell align="right">{totalRow.rejectQty}</TableCell>
              <TableCell align="right">{totalRow.rejectionPct}</TableCell>
              <TableCell align="right">{totalRow.oeePct}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
