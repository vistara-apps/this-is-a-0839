import { createContext, useContext, useState, useEffect } from 'react';
import { useAccount } from 'wagmi';

const UserContext = createContext();

export function UserProvider({ children }) {
  const { address, isConnected } = useAccount();
  const [user, setUser] = useState(null);
  const [computeCredits, setComputeCredits] = useState(0);

  useEffect(() => {
    if (isConnected && address) {
      // Mock user data - in real app, fetch from backend
      setUser({
        userId: address,
        username: `user_${address.slice(-6)}`,
        walletAddress: address,
        apiKey: `dc_${Math.random().toString(36).substring(2)}`,
        role: 'consumer',
      });
      setComputeCredits(1000); // Mock credits
    } else {
      setUser(null);
      setComputeCredits(0);
    }
  }, [address, isConnected]);

  const value = {
    user,
    computeCredits,
    setComputeCredits,
    isConnected,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
}