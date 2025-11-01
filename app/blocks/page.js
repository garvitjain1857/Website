"use client";
import * as React from 'react';
import { Box, Container, Typography, Card, CardContent, Stack, TextField, Button } from '@mui/material';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import WalletConnectBar from '../../components/WalletConnectBar';
import { useContext, useEffect, useState } from 'react';
import { BlockchainContext } from '../../contexts/BlockchainContext';

export default function BlocksPage() {
  const { chain, nodeStatus } = useContext(BlockchainContext);
  const [query, setQuery] = useState('');
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography variant="h3" fontWeight={800} gutterBottom>Blocks</Typography>
        <WalletConnectBar />
        <Card>
          <CardContent>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 2 }}>
              <TextField label="Block Height / Hash" size="small" fullWidth value={query} onChange={(e)=>setQuery(e.target.value)} />
              <Button variant="contained">Lookup</Button>
            </Stack>
            <Typography color="text.secondary" sx={{ mb: 2 }}>Status: {nodeStatus ? 'Online' : 'Unknown'}</Typography>
            <Typography variant="h6" sx={{ mb: 1 }}>Recent Blocks</Typography>
            <Stack spacing={1}>
              {(chain || []).slice(-10).reverse().map(b => (
                <Typography key={b.index} variant="body2">#{b.index} • tx: {(b.transactions||[]).length} • {new Date(b.timestamp*1000).toLocaleString()}</Typography>
              ))}
            </Stack>
          </CardContent>
        </Card>
      </Container>
      <Footer />
    </Box>
  );
}

