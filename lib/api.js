import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_BLOCKCHAIN_API || 'http://127.0.0.1';
let currentPort = 8081;

export const setNetworkPort = (port) => {
  currentPort = port;
};

const axiosInstance = axios.create({
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

export const getStatus = () => axiosInstance.get(`${BASE_URL}:${currentPort}/status`);
export const getChain = () => axiosInstance.get(`${BASE_URL}:${currentPort}/chain`);
export const submitTransaction = (tx) => axiosInstance.post(`${BASE_URL}:${currentPort}/submit`, tx);
export const deployContract = (owner, wasmBase64) => axiosInstance.post(`${BASE_URL}:${currentPort}/deploy`, [owner, wasmBase64]);
export const callContract = (call) => axiosInstance.post(`${BASE_URL}:${currentPort}/call_contract`, call);

export const requestQNB = async (address, amount, retries = 3) => {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await axiosInstance.post(`${BASE_URL}:${currentPort}/faucet`, [address, amount.toString()]);
    } catch (error) {
      if (attempt === retries) throw error;
      await new Promise(r => setTimeout(r, 2000));
    }
  }
};

export const registerValidator = (pubkey, stake) => axiosInstance.post(`${BASE_URL}:${currentPort}/register_validator`, [pubkey, stake.toString()]);

export const getBalance = async (address, retries = 3) => {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await axiosInstance.post(`${BASE_URL}:${currentPort}/balance`, address);
    } catch (error) {
      if (attempt === retries) throw error;
      await new Promise(r => setTimeout(r, 2000));
    }
  }
};


