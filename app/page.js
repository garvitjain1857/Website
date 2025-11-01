"use client";
import * as React from 'react';
import { Box, Container } from '@mui/material';
import Header from '../components/Header';
import Hero from '../components/Hero';
import FeatureGrid from '../components/FeatureGrid';
import QuantumSection from '../components/QuantumSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Hero />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <FeatureGrid />
        <QuantumSection />
        <CTASection />
      </Container>
      <Footer />
    </Box>
  );
}

