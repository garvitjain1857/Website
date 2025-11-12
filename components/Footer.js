"use client";
import * as React from 'react';
import { Box, Container, Stack, Typography, Link as MuiLink } from '@mui/material';

export default function Footer() {
  return (
    <Box component="footer" sx={{ mt: 'auto', py: 4, borderTop: '1px solid', borderColor: 'divider' }}>
      <Container maxWidth="lg">
        <Stack direction={{ xs: 'column', sm: 'row' }} alignItems="center" justifyContent="space-between" spacing={2}>
          <Typography variant="body2" color="text.secondary">© {new Date().getFullYear()} Quantum Blockchain</Typography>
          <Stack direction="row" spacing={2}>
            <MuiLink href="/features" underline="hover">Features</MuiLink>
            <MuiLink href="/about" underline="hover">About</MuiLink>
            <MuiLink href="/qnb-token" underline="hover">QNB Token</MuiLink>
            <MuiLink href="/qwallet" underline="hover">Qwallet</MuiLink>
            <MuiLink href="https://cybranex.gitbook.io/cybranex-docs/" target="_blank" rel="noopener noreferrer" underline="hover">Docs</MuiLink>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

