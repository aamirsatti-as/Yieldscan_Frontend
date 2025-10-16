import { useState, useCallback, useEffect } from 'react';
import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { injected } from 'wagmi/connectors';
import type { WalletInfo } from '../types';
import { useManualWalletStore } from '../store/manualWalletStore';

export default function useWalletConnection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { manualAddress, clearManualAddress } = useManualWalletStore();

  // Use wagmi hooks for wallet connection
  const { address, isConnected, chainId } = useAccount();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();

  // Create a wallet info object to match your existing implementation
  const effectiveAddress = manualAddress || address || '';
  const wallet: WalletInfo = {
    // address: address || '',
    address: '0x933cbA14C63C818eF96a50Ad8b58fc92ebE4CA85',
    // address: '0x5fbc2F7B45155CbE713EAa9133Dd0e88D74126f6',
    isConnected: isConnected || false,
    chainId: chainId || 0
  };

  const openConnectModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const closeConnectModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const connectWallet = useCallback(() => {
    connect({ connector: injected() });
    closeConnectModal();
  }, [connect, closeConnectModal]);

  const disconnectWallet = useCallback(() => {
    disconnect();
    clearManualAddress();
  }, [disconnect]);

  return {
    wallet,
    isModalOpen,
    openConnectModal,
    closeConnectModal,
    connectWallet,
    disconnectWallet
  };
}