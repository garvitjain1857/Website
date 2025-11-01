"use client";
import * as React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function AnalyticsPage() {
  const cards = [
    { title: 'TPS', value: '—' },
    { title: 'Finality', value: '—' },
    { title: 'Active Validators', value: '—' },
    { title: 'Total TX', value: '—' },
  ];
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography variant="h3" fontWeight={800} gutterBottom>Analytics</Typography>
        <Grid container spacing={3}>
          {cards.map(c => (
            <Grid item xs={12} sm={6} md={3} key={c.title}>
              <Card>
                <CardContent>
                  <Typography variant="h6">{c.title}</Typography>
                  <Typography color="text.secondary" variant="h4">{c.value}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
      <Footer />
    </Box>
  );
}

