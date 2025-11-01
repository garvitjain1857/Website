"use client";
import * as React from 'react';
import { Box, Container, Typography, Stack, Card, CardContent } from '@mui/material';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function AboutPage() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography variant="h2" fontWeight={700} gutterBottom>
          About Quantum Blockchain
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          A next-generation, quantum-resistant blockchain platform designed for high performance and security.
        </Typography>
        <Stack spacing={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">Mission</Typography>
              <Typography color="text.secondary">
                Build a secure, scalable, and developer-friendly blockchain resilient to quantum adversaries.
              </Typography>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <Typography variant="h6">What makes it quantum-resistant?</Typography>
              <Typography color="text.secondary">
                We adopt post-quantum cryptography primitives (e.g., lattice-based signatures) and upgradeable
                key schemes to remain secure against Shor and Grover style attacks.
              </Typography>
            </CardContent>
          </Card>
        </Stack>
      </Container>
      <Footer />
    </Box>
  );
}

