"use client";
import * as React from 'react';
import { Box, Card, CardContent, Stack, Typography, Button } from '@mui/material';
import Link from 'next/link';

export default function CTASection() {
  return (
    <Box sx={{ mt: 6 }}>
      <Card>
        <CardContent>
          <Stack direction={{ xs: 'column', md: 'row' }} alignItems={{ xs: 'stretch', md: 'center' }} justifyContent="space-between" spacing={2}>
            <Box>
              <Typography variant="h5" fontWeight={700}>Build on Quantum</Typography>
              <Typography color="text.secondary">Read docs, deploy contracts, and explore the network.</Typography>
            </Box>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button variant="contained" component={Link} href="http://20.244.11.61:3000/" target="_blank" rel="noopener noreferrer">Get Started</Button>
              <Button variant="outlined" component={Link} href="/quantum">Learn Quantum Safety</Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}

