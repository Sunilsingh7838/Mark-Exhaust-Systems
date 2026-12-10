import React from 'react';
import {
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

function getStatusColor(value) {
  if (value === 'Running' || value === 'Completed') return 'success';
  if (value === 'Breakdown' || value === 'Stop') return 'error';
  if (value === 'In Progress') return 'warning';
  return 'default';
}

export default function DataTableCard({ title, columns, rows, rowKey }) {
  return (
    <Paper sx={{ p: { xs: 2, sm: 2.5 }, height: '100%' }}>
      <Typography variant="subtitle1" color="text.primary" mb={1.75}>
        {title}
      </Typography>

      <TableContainer sx={{ overflowX: 'auto' }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell key={column.key} align={column.align || 'left'} sx={{ whiteSpace: 'nowrap' }}>
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row, index) => (
              <TableRow
                key={rowKey ? row[rowKey] : index}
                hover
                sx={{ '&:hover': { bgcolor: 'rgba(56, 189, 248, 0.06)' } }}
              >
                {columns.map((column) => (
                  <TableCell
                    key={column.key}
                    align={column.align || 'left'}
                    sx={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}
                  >
                    {column.key === 'status' ? (
                      <Chip
                        label={row[column.key]}
                        color={getStatusColor(row[column.key])}
                        size="small"
                        sx={{ fontWeight: 600 }}
                      />
                    ) : (
                      row[column.key]
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
