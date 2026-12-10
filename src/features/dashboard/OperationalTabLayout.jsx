import React, { useEffect, useState } from 'react';
import { Box, Button, CircularProgress, Fade, Typography } from '@mui/material';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import { dashboardApi } from '../../data/dashboardData';

export default function OperationalTabLayout({
  title,
  description,
  moduleId,
  children,
}) {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    let active = true;
    dashboardApi.getSummary().then((res) => {
      if (active) setSummary(res);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!summary) {
    return (
      <Box sx={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress color="primary" />
      </Box>
    );
  }

  return (
    <Fade in timeout={400}>
      <Box>
        <Box sx={{ mb: 2.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
            <Typography variant="h5" fontWeight={800} color="text.primary">
              {title}
            </Typography>
            {moduleId === 'production' && (
              <Button
                type="button"
                size="small"
                variant="outlined"
                startIcon={<FileDownloadOutlinedIcon />}
                sx={{ flexShrink: 0 }}
              >
                Export to Excel
              </Button>
            )}
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {description}
          </Typography>
        </Box>
        {children(summary)}
      </Box>
    </Fade>
  );
}
