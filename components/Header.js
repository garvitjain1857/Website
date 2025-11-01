"use client";
import * as React from 'react';
import Link from 'next/link';
import { AppBar, Box, Toolbar, Typography, Button, Stack } from '@mui/material';

export default function Header() {
  return (
    <AppBar position="sticky" color="transparent" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider', backdropFilter: 'blur(8px)' }}>
      <Toolbar sx={{ maxWidth: 1200, width: '100%', mx: 'auto' }}>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 800 }}>
        CybraneX Quantum Blockchain
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button component={Link} href="/" color="inherit">Home</Button>
          {/* <Button component={Link} href="/blocks" color="inherit">Blocks</Button>
          <Button component={Link} href="/smart-contract" color="inherit">Smart Contracts</Button>
          <Button component={Link} href="/faucet" color="inherit">Faucet</Button>
          <Button component={Link} href="/analytics" color="inherit">Analytics</Button>
          <Button component={Link} href="/voting" color="inherit">Voting</Button>
          <Button component={Link} href="/token" color="inherit">Token</Button>
          <Button component={Link} href="/nft" color="inherit">NFT</Button> */}
          <Button component="a" href="http://20.244.11.61:3000/" color="inherit" target="_blank" rel="noopener noreferrer">Get Started</Button>
          <Button component={Link} href="https://cybranex.gitbook.io/cybranex-docs/" color="inherit" target="_blank" rel="noopener noreferrer">Docs</Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

