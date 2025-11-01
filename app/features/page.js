"use client";
import * as React from 'react';
import { Box, Container, Typography } from '@mui/material';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import FeatureGrid from '../../components/FeatureGrid';

export default function FeaturesPage() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography variant="h2" fontWeight={700} gutterBottom>
          Features
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 6 }}>
          Explore quantum-resistant cryptography, high throughput consensus, smart contracts, and developer tooling.
        </Typography>
        <FeatureGrid detailed />
      </Container>
      <Footer />
    </Box>
  );
}

