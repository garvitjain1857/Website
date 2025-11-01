"use client";
import * as React from 'react';
import { Box, Grid, Typography, Card, CardContent } from '@mui/material';

export default function QuantumSection() {
  return (
    <Box sx={{ my: 6 }}>
      <Grid container spacing={3} alignItems="stretch">
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Designed for a Post‑Quantum World
              </Typography>
              <Typography color="text.secondary">
                We integrate post‑quantum cryptography and provide an upgrade path as new PQC standards emerge.
                Keys are rotateable and multi‑algorithm, protecting long‑lived assets against future adversaries.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%', background: 'radial-gradient(400px 200px at 70% 30%, rgba(103,58,183,0.25), transparent)' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Highlights
              </Typography>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                <li>Post‑quantum signatures</li>
                <li>Upgradeable cryptography</li>
                <li>High performance verification</li>
                <li>Developer‑centric tooling</li>
              </ul>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

