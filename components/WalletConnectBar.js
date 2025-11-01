"use client";
import * as React from 'react';
import { useContext, useState } from 'react';
import { BlockchainContext } from '../contexts/BlockchainContext';
import { Stack, TextField, Button, Typography } from '@mui/material';

export default function WalletConnectBar() {
  const { walletAddress, connectWallet, generateWallet, balance } = useContext(BlockchainContext);
  const [input, setInput] = useState('');

  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ my: 2 }} alignItems="center">
      <Typography variant="body2" sx={{ flexGrow: 1 }}>
        {walletAddress ? `Connected: ${walletAddress.slice(0,6)}...${walletAddress.slice(-4)} | Balance: ${balance}` : 'No wallet connected'}
      </Typography>
      <TextField size="small" placeholder="0x... address" value={input} onChange={e => setInput(e.target.value)} sx={{ minWidth: 280 }} />
      <Button variant="outlined" onClick={() => connectWallet(input)}>Connect</Button>
      <Button variant="contained" onClick={() => generateWallet()}>Generate</Button>
    </Stack>
  );
}

