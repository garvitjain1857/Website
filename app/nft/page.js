"use client";
import * as React from 'react';
import { Box, Container, Typography, Card, CardContent, Stack, TextField, Button } from '@mui/material';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function NftPage() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography variant="h3" fontWeight={800} gutterBottom>NFT DApp</Typography>
        <Card>
          <CardContent>
            <Stack spacing={2}>
              <TextField label="Metadata URI" fullWidth />
              <Button variant="contained">Mint NFT</Button>
            </Stack>
          </CardContent>
        </Card>
      </Container>
      <Footer />
    </Box>
  );
}

