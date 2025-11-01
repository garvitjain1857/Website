"use client";
import * as React from 'react';
import { Box, Container, Typography, Card, CardContent, Stack, TextField, Button } from '@mui/material';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import WalletConnectBar from '../../components/WalletConnectBar';
import { useContext, useState } from 'react';
import { BlockchainContext } from '../../contexts/BlockchainContext';
import { deployContract, callContract } from '../../lib/api';

export default function SmartContractPage() {
  const { walletAddress } = useContext(BlockchainContext);
  const [code, setCode] = useState('');
  const [fn, setFn] = useState('');
  const [args, setArgs] = useState('[]');
  const [msg, setMsg] = useState('');
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography variant="h3" fontWeight={800} gutterBottom>Smart Contracts</Typography>
        <WalletConnectBar />
        <Card>
          <CardContent>
            <Stack spacing={2}>
              <TextField label="WASM/Contract Code (base64)" multiline minRows={4} value={code} onChange={e=>setCode(e.target.value)} />
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField label="Function" value={fn} onChange={e=>setFn(e.target.value)} />
                <TextField label="Args (JSON)" value={args} onChange={e=>setArgs(e.target.value)} />
              </Stack>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button variant="contained" disabled={!walletAddress} onClick={async()=>{
                  try { const r = await deployContract(walletAddress, code); setMsg(`Deployed: ${JSON.stringify(r.data)}`);} catch(e){ setMsg(`Error: ${e.message}`); }
                }}>Deploy</Button>
                <Button variant="outlined" onClick={async()=>{
                  try { const r = await callContract({ contract_id: 'custom', method: fn, args: JSON.parse(args) }); setMsg(`Called: ${JSON.stringify(r.data)}`);} catch(e){ setMsg(`Error: ${e.message}`); }
                }}>Call</Button>
              </Stack>
              {msg && <Typography color="text.secondary">{msg}</Typography>}
            </Stack>
          </CardContent>
        </Card>
      </Container>
      <Footer />
    </Box>
  );
}

