"use client";
import * as React from 'react';
import { Grid, Card, CardContent, Typography, Chip, Stack } from '@mui/material';
import SecurityIcon from '@mui/icons-material/Security';
import SpeedIcon from '@mui/icons-material/Speed';
import HubIcon from '@mui/icons-material/Hub';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

const base = [
  { title: 'Quantum‑Safe Crypto', desc: 'Post‑quantum signatures and upgradeable key schemes.', icon: <SecurityIcon color="primary" /> },
  { title: 'High Throughput', desc: 'Optimized consensus and batching for low latency.', icon: <SpeedIcon color="primary" /> },
  { title: 'Smart Contracts', desc: 'WASM‑based execution and robust SDKs.', icon: <HubIcon color="primary" /> },
  { title: 'Great DX', desc: 'Modern toolchain, APIs, and CLI for developers.', icon: <AutoAwesomeIcon color="primary" /> },
];

export default function FeatureGrid({ detailed = false }) {
  const items = detailed
    ? [
        ...base,
        { title: 'Interoperability', desc: 'Bridges and standards for cross‑chain flows.', icon: <HubIcon color="primary" /> },
        { title: 'Analytics', desc: 'Explorer, metrics, and on‑chain insights.', icon: <SpeedIcon color="primary" /> },
      ]
    : base;

  return (
    <Grid container spacing={3} sx={{ mb: 6 }}>
      {items.map((f) => (
        <Grid key={f.title} item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                {f.icon}
                <Typography variant="h6">{f.title}</Typography>
              </Stack>
              <Typography color="text.secondary">{f.desc}</Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                <Chip label="Secure" size="small" />
                <Chip label="Scalable" size="small" />
                <Chip label="Modern" size="small" />
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

