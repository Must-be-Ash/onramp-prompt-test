"use client";

import { useState } from 'react';

interface OnrampButtonProps {
  walletAddress: string;
  className?: string;
  children?: React.ReactNode;
}

export function OnrampButton({ 
  walletAddress, 
  className = '',
  children = 'Buy Crypto' 
}: OnrampButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleOnramp = async () => {
    if (!walletAddress) {
      setError('Wallet address is required');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Generate onramp URL via API route
      const response = await fetch('/api/onramp/generate-url', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          addresses: [
            {
              address: walletAddress,
              blockchains: ['base', 'ethereum']
            }
          ],
          assets: ['ETH', 'USDC', 'BTC'],
          defaultAsset: 'USDC',
          defaultNetwork: 'base'
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate onramp URL');
      }

      const { url } = await response.json();
      
      // Redirect to onramp
      window.open(url, '_blank');
      
    } catch (error) {
      console.error('Onramp error:', error);
      setError(error instanceof Error ? error.message : 'Failed to open onramp');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <button
        onClick={handleOnramp}
        disabled={isLoading || !walletAddress}
        className={`btn-primary w-full py-2 px-4 rounded-lg text-sm disabled:opacity-50 ${className}`}
      >
        {isLoading ? 'Opening...' : children}
      </button>
      {error && (
        <p className="mt-2 text-sm text-red-300">{error}</p>
      )}
    </div>
  );
} 