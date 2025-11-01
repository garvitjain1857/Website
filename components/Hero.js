"use client";
import * as React from 'react';
import { Box, Container, Typography, Button, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import Link from 'next/link';
import ParticlesBg from './ParticlesBg';

export default function Hero() {
  return (
    <Box sx={{ position: 'relative', overflow: 'hidden', py: { xs: 8, md: 14 }, background: 'radial-gradient(1200px 600px at 80% -10%, rgba(63,81,181,0.25), transparent), linear-gradient(180deg, rgba(0,0,0,0.02), transparent)' }}>
      <ParticlesBg />
      <Container maxWidth="lg">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Typography variant="h2" fontWeight={800} gutterBottom>
            Quantum‑Resistant Blockchain
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 720, mb: 4 }}>
            Secure, scalable, and built for the post‑quantum era. Ship dapps faster with modern tooling and performance.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button variant="contained" size="large" component={Link} href="/features">Explore Features</Button>
            <Button variant="outlined" size="large" component={Link} href="https://cybranex.gitbook.io/cybranex-docs/" target="_blank" rel="noopener noreferrer">Read Docs</Button>
          </Stack>
        </motion.div>
      </Container>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(800px 400px at 10% 10%, rgba(0,150,136,0.15), transparent)' }}
      />
    </Box>
  );
}

