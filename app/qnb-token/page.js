"use client";
import * as React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Stack,
  Chip,
  Divider,
  TextField,
  Button,
} from "@mui/material";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import WalletConnectBar from "../../components/WalletConnectBar";
import { useContext, useState } from "react";
import { BlockchainContext } from "../../contexts/BlockchainContext";

const HIGHLIGHTS = [
  { label: "Quantum-Safe", color: "primary" },
  { label: "Utility Token", color: "secondary" },
  { label: "Community Driven", color: "success" },
];

export default function QNBTokenPage() {
  const { walletAddress, balance, requestQNB, sendQNB } = useContext(BlockchainContext);
  const [faucetAmount, setFaucetAmount] = useState("25");
  const [faucetMessage, setFaucetMessage] = useState("");
  const [transferTo, setTransferTo] = useState("");
  const [transferAmount, setTransferAmount] = useState("");
  const [transferMessage, setTransferMessage] = useState("");
  const [pending, setPending] = useState({ faucet: false, transfer: false });

  const handleFaucet = async () => {
    if (!walletAddress) {
      setFaucetMessage("Connect or generate a wallet to request QNB.");
      return;
    }
    const amount = Number(faucetAmount);
    if (!amount || amount <= 0) {
      setFaucetMessage("Enter a positive request amount.");
      return;
    }
    try {
      setPending((p) => ({ ...p, faucet: true }));
      await requestQNB(walletAddress, amount);
      setFaucetMessage(`Requested ${amount} QNB for ${walletAddress.slice(0, 6)}…${walletAddress.slice(-4)}. Balance will update shortly.`);
    } catch (error) {
      setFaucetMessage(error?.message || "Request failed. Please try again.");
    } finally {
      setPending((p) => ({ ...p, faucet: false }));
    }
  };

  const handleTransfer = async () => {
    const amount = Number(transferAmount);
    if (!transferTo || !/^0x[a-fA-F0-9]{40}$/.test(transferTo)) {
      setTransferMessage("Provide a valid recipient address.");
      return;
    }
    if (!amount || amount <= 0) {
      setTransferMessage("Enter a positive transfer amount.");
      return;
    }
    try {
      setPending((p) => ({ ...p, transfer: true }));
      const response = await sendQNB(transferTo, amount);
      setTransferMessage(response?.message || "Transfer submitted.");
      setTransferAmount("");
      setTransferTo("");
    } catch (error) {
      setTransferMessage(error?.message || "Transfer failed. Please try again.");
    } finally {
      setPending((p) => ({ ...p, transfer: false }));
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography variant="h3" fontWeight={800} gutterBottom>
          QNB Token
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4, maxWidth: 720 }}>
          QNB is the native asset that powers CybraneX. Use it to pay for quantum-secure transactions,
          participate in governance, and access premium compute services inside the ecosystem.
        </Typography>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Token Economics
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Stack spacing={2}>
                  <Typography>
                    • Symbol: <strong>QNB</strong>
                  </Typography>
                  <Typography>
                    • Initial Supply: <strong>100,000,000 QNB</strong>
                  </Typography>
                  <Typography>
                    • Emission: Protocol-governed rewards with quadratic decay over 10 years.
                  </Typography>
                  <Typography>
                    • Utility: Transaction fees, validator staking, module access, and cross-chain liquidity.
                  </Typography>
                  <Typography>
                    • Governance: Token holders can vote on upgrades, validator sets, and treasury spend.
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: "100%" }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Highlights
                </Typography>
                <Stack spacing={1}>
                  {HIGHLIGHTS.map((chip) => (
                    <Chip key={chip.label} label={chip.label} color={chip.color} variant="outlined" />
                  ))}
                </Stack>
                <Divider sx={{ my: 3 }} />
                <Typography variant="body2" color="text.secondary">
                  Current Balance
                </Typography>
                <Typography variant="h5" fontWeight={700}>
                  {balance ?? 0} QNB
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {walletAddress ? `Wallet: ${walletAddress.slice(0, 6)}…${walletAddress.slice(-4)}` : "Connect a wallet below"}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <WalletConnectBar />

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Request Test QNB
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>
                  Use the faucet to bootstrap development or demos on the CybraneX testnet.
                </Typography>
                <Stack spacing={2}>
                  <TextField
                    label="Amount"
                    type="number"
                    value={faucetAmount}
                    onChange={(event) => setFaucetAmount(event.target.value)}
                    fullWidth
                    inputProps={{ min: 1 }}
                  />
                  <Button variant="contained" onClick={handleFaucet} disabled={pending.faucet}>
                    {pending.faucet ? "Requesting…" : "Request QNB"}
                  </Button>
                  {faucetMessage && <Typography color="text.secondary">{faucetMessage}</Typography>}
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Transfer QNB
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>
                  Send QNB to another testnet wallet using the CybraneX token contract.
                </Typography>
                <Stack spacing={2}>
                  <TextField
                    label="Recipient Address"
                    value={transferTo}
                    onChange={(event) => setTransferTo(event.target.value)}
                    fullWidth
                  />
                  <TextField
                    label="Amount"
                    type="number"
                    value={transferAmount}
                    onChange={(event) => setTransferAmount(event.target.value)}
                    fullWidth
                    inputProps={{ min: 0 }}
                  />
                  <Button variant="contained" onClick={handleTransfer} disabled={pending.transfer}>
                    {pending.transfer ? "Submitting…" : "Send QNB"}
                  </Button>
                  {transferMessage && <Typography color="text.secondary">{transferMessage}</Typography>}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
      <Footer />
    </Box>
  );
}


