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
  TextField,
  Button,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import WalletConnectBar from "../../components/WalletConnectBar";
import { useContext, useMemo, useState, useEffect } from "react";
import { BlockchainContext } from "../../contexts/BlockchainContext";

export default function QwalletPage() {
  const {
    walletAddress,
    balance,
    transactions,
    currentPort,
    setCurrentPort,
    requestQNB,
  } = useContext(BlockchainContext);

  const [portInput, setPortInput] = useState(currentPort.toString());
  const [portMessage, setPortMessage] = useState("");
  const [faucetAmount, setFaucetAmount] = useState("10");
  const [faucetMessage, setFaucetMessage] = useState("");
  const [pending, setPending] = useState({ faucet: false });

  useEffect(() => {
    setPortInput(currentPort.toString());
  }, [currentPort]);

  const recentTransactions = useMemo(() => transactions.slice(-8).reverse(), [transactions]);

  const handlePortUpdate = () => {
    const parsed = Number(portInput);
    if (!parsed || parsed < 1 || parsed > 65535) {
      setPortMessage("Enter a valid RPC port between 1 and 65535.");
      return;
    }
    setCurrentPort(parsed);
    setPortMessage(`RPC port set to ${parsed}. Node data will refresh automatically.`);
  };

  const handleFaucet = async () => {
    if (!walletAddress) {
      setFaucetMessage("Connect or generate a wallet to receive QNB.");
      return;
    }
    const amount = Number(faucetAmount);
    if (!amount || amount <= 0) {
      setFaucetMessage("Enter a positive request amount.");
      return;
    }
    try {
      setPending({ faucet: true });
      await requestQNB(walletAddress, amount);
      setFaucetMessage(`Requested ${amount} QNB. Balance and history will update once the transaction confirms.`);
    } catch (error) {
      setFaucetMessage(error?.message || "Request failed. Please try again.");
    } finally {
      setPending({ faucet: false });
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography variant="h3" fontWeight={800} gutterBottom>
          Qwallet
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4, maxWidth: 760 }}>
          Manage your CybraneX wallet, monitor balances, and keep tabs on quantum-secure transfers. Qwallet
          connects directly to the local node RPC for rapid iteration on testnet flows.
        </Typography>

        <WalletConnectBar />

        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Wallet Snapshot
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Stack spacing={1.5}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography color="text.secondary">Address</Typography>
                    {walletAddress ? (
                      <Chip label={`${walletAddress.slice(0, 10)}…${walletAddress.slice(-6)}`} />
                    ) : (
                      <Chip label="Not Connected" color="warning" />
                    )}
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography color="text.secondary">Balance</Typography>
                    <Typography variant="h5" fontWeight={700}>
                      {balance ?? 0} QNB
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography color="text.secondary">RPC Port</Typography>
                    <Typography variant="body1" fontWeight={600}>
                      {currentPort}
                    </Typography>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Node Connection
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>
                  Point Qwallet at a different local or remote CybraneX node by changing the RPC port.
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <TextField
                    label="RPC Port"
                    value={portInput}
                    onChange={(event) => setPortInput(event.target.value)}
                    type="number"
                    fullWidth
                    inputProps={{ min: 1, max: 65535 }}
                  />
                  <Button variant="contained" onClick={handlePortUpdate}>
                    Update Port
                  </Button>
                </Stack>
                {portMessage && (
                  <Typography color="text.secondary" sx={{ mt: 2 }}>
                    {portMessage}
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Request Test QNB
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>
                  Need tokens for development? Request fresh QNB from the faucet.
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
            <Card sx={{ height: "100%" }}>
              <CardContent sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <Typography variant="h6" gutterBottom>
                  Recent Activity
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>
                  Latest transfers related to your connected wallet.
                </Typography>
                <Box sx={{ flexGrow: 1, overflow: "auto" }}>
                  <Table size="small" stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell>Block</TableCell>
                        <TableCell>Direction</TableCell>
                        <TableCell>Counterparty</TableCell>
                        <TableCell align="right">Amount</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {walletAddress && recentTransactions.length > 0 ? (
                        recentTransactions.map((tx, index) => {
                          const outgoing = tx.from?.toLowerCase() === walletAddress.toLowerCase();
                          const counterparty = outgoing ? tx.to : tx.from;
                          return (
                            <TableRow key={`${tx.blockIndex}-${index}`}>
                              <TableCell>{tx.blockIndex}</TableCell>
                              <TableCell>
                                <Chip
                                  label={outgoing ? "Sent" : "Received"}
                                  color={outgoing ? "error" : "success"}
                                  size="small"
                                />
                              </TableCell>
                              <TableCell>{counterparty ? `${counterparty.slice(0, 6)}…${counterparty.slice(-4)}` : "—"}</TableCell>
                              <TableCell align="right">{tx.amount}</TableCell>
                            </TableRow>
                          );
                        })
                      ) : (
                        <TableRow>
                          <TableCell colSpan={4} align="center">
                            {walletAddress ? "No activity yet." : "Connect a wallet to view activity."}
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
      <Footer />
    </Box>
  );
}


