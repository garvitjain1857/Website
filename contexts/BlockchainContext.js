"use client";
import React, { createContext, useState, useEffect, useCallback } from 'react';
import { getStatus, getChain, getBalance, submitTransaction, requestQNB, setNetworkPort } from '../lib/api';

export const BlockchainContext = createContext();

export function BlockchainProvider({ children }) {
  const [walletAddress, setWalletAddress] = useState('');
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [nodeStatus, setNodeStatus] = useState(null);
  const [chain, setChain] = useState([]);
  const [connectionError, setConnectionError] = useState('');
  const [currentPort, setCurrentPort] = useState(8081);

  useEffect(() => {
    setNetworkPort(currentPort);
  }, [currentPort]);

  useEffect(() => {
    (async () => {
      try {
        const [statusRes, chainRes] = await Promise.all([getStatus(), getChain()]);
        setNodeStatus(statusRes.data);
        setChain(chainRes.data || []);
      } catch {}
    })();
  }, [currentPort]);

  useEffect(() => {
    if (walletAddress) {
      updateBalance(walletAddress);
      updateTransactions(chain);
    }
  }, [walletAddress, chain]);

  const updateTransactions = (chainData) => {
    if (!walletAddress) return;
    const lw = walletAddress.toLowerCase();
    const txs = chainData.flatMap(block =>
      (block.transactions || [])
        .filter(tx => (tx.from||'').toLowerCase() === lw || (tx.to||'').toLowerCase() === lw)
        .map(tx => ({
          blockIndex: block.index,
          from: tx.from,
          to: tx.to,
          amount: tx.amount,
          timestamp: block.timestamp,
          contractCall: tx.contract_call,
        }))
    );
    setTransactions(txs);
  };

  const connectWallet = (address) => {
    if (/^0x[a-fA-F0-9]{40}$/.test(address)) {
      setWalletAddress(address);
      setConnectionError('');
      return true;
    }
    setConnectionError('Invalid address');
    return false;
  };

  const generateWallet = () => {
    const randomHex = '0x' + [...Array(40)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');
    setWalletAddress(randomHex);
    setConnectionError('');
    return randomHex;
  };

  const updateBalance = async (address) => {
    try {
      const res = await getBalance(address);
      setBalance(res.data.balance || 0);
    } catch {
      setBalance(0);
    }
  };

  const sendQNB = async (to, amount) => {
    if (!walletAddress) return { success: false, message: 'Connect wallet' };
    try {
      const payload = {
        from: walletAddress,
        to,
        amount,
        contract_call: {
          contract_id: 'tqnb_token',
          method: 'transfer',
          args: [to, amount.toString()],
        },
        signature: [],
      };
      const response = await submitTransaction(payload);
      await updateBalance(walletAddress);
      const newChain = (await getChain()).data;
      setChain(newChain);
      updateTransactions(newChain);
      return { success: true, message: `Transferred: ${response.data}` };
    } catch (e) {
      return { success: false, message: e.message };
    }
  };

  return (
    <BlockchainContext.Provider value={{
      walletAddress,
      connectWallet,
      generateWallet,
      balance,
      transactions,
      nodeStatus,
      chain,
      sendQNB,
      requestQNB,
      currentPort,
      setCurrentPort,
    }}>
      {children}
    </BlockchainContext.Provider>
  );
}


