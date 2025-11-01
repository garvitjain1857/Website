"use client";
import * as React from 'react';
import { Box, Container, Typography, Card, CardContent, Stack, TextField, Button, Alert } from '@mui/material';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import WalletConnectBar from '../../components/WalletConnectBar';
import { useContext, useState } from 'react';
import { BlockchainContext } from '../../contexts/BlockchainContext';

export default function FaucetPage() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { walletAddress, requestQNB } = useContext(BlockchainContext);
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography variant="h3" fontWeight={800} gutterBottom>Faucet</Typography>
        <WalletConnectBar />
        <Card>
          <CardContent>
            <Stack spacing={2}>
              <TextField label="Address" fullWidth />
              <Button disabled={!walletAddress || loading} variant="contained" onClick={async () => {
                if (!walletAddress) return;
                setLoading(true);
                try {
                  await requestQNB(walletAddress, 10);
                  setMessage('Requested test tokens.');
                } catch (e) {
                  setMessage(`Error: ${e.message}`);
                } finally {
                  setLoading(false);
                }
              }}>Request Tokens</Button>
              {message && <Alert severity="success">{message}</Alert>}
            </Stack>
          </CardContent>
        </Card>
      </Container>
      <Footer />
    </Box>
  );
}

