"use client";
import * as React from 'react';
import { Box, Container, Typography, Card, CardContent, Stack, TextField, Button } from '@mui/material';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import WalletConnectBar from '../../components/WalletConnectBar';
import { useContext, useState } from 'react';
import { BlockchainContext } from '../../contexts/BlockchainContext';

export default function TokenPage() {
  const { sendQNB } = useContext(BlockchainContext);
  const [to, setTo] = useState('');
  const [amt, setAmt] = useState('');
  const [msg, setMsg] = useState('');
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography variant="h3" fontWeight={800} gutterBottom>Token DApp</Typography>
        <WalletConnectBar />
        <Card>
          <CardContent>
            <Stack spacing={2}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField label="Recipient" fullWidth value={to} onChange={e=>setTo(e.target.value)} />
                <TextField label="Amount" type="number" value={amt} onChange={e=>setAmt(e.target.value)} />
              </Stack>
              <Button variant="contained" onClick={async () => {
                const res = await sendQNB(to, Number(amt));
                setMsg(res.message);
              }}>Transfer</Button>
              {msg && <Typography color="text.secondary">{msg}</Typography>}
            </Stack>
          </CardContent>
        </Card>
      </Container>
      <Footer />
    </Box>
  );
}

