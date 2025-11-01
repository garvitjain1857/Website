"use client";
import * as React from 'react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import theme from '../theme/theme';
import { BlockchainProvider } from '../contexts/BlockchainContext';

export default function Providers({ children }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BlockchainProvider>
        {children}
      </BlockchainProvider>
    </ThemeProvider>
  );
}

