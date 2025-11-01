"use client";
import * as React from 'react';
import { Box, Container, Typography, Card, CardContent, Stack, TextField, Button } from '@mui/material';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function VotingPage() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography variant="h3" fontWeight={800} gutterBottom>Voting DApp</Typography>
        <Card>
          <CardContent>
            <Stack spacing={2}>
              <TextField label="Proposal" fullWidth />
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button variant="contained">Create Proposal</Button>
                <Button variant="outlined">Vote</Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      </Container>
      <Footer />
    </Box>
  );
}

