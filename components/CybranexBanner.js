"use client";
import * as React from 'react';
import { Box, Typography } from '@mui/material';

export default function CybranexBanner() {
  return (
    <Box sx={{ width: '100%', bgcolor: 'primary.main', color: 'black', py: 0.5, textAlign: 'center' }}>
      <Typography variant="caption" sx={{ fontWeight: 700 }}>
        CybraneX — Quantum Blockchain
      </Typography>
    </Box>
  );
}

