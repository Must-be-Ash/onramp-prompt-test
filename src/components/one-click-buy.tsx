"use client";

import { useState } from 'react';

interface OneClickBuyProps {
  walletAddress: string;
  asset?: string;
  amount?: number;
  currency?: string;
}

export function OneClickBuy({ 
  walletAddress, 
  asset = 'USDC', 
  amount = 10,
  currency = 'USD' 
}: OneClickBuyProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleOneClickBuy = async () => {
    setIsLoading(true);

    try {
      // Generate onramp URL via API route
      const response = await fetch('/api/onramp/generate-url', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          addresses: [{ address: walletAddress, blockchains: ['base'] }],
          assets: [asset],
          defaultAsset: asset,
          presetFiatAmount: amount,
          defaultNetwork: 'base'
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate onramp URL');
      }

      const { url } = await response.json();

      window.open(url, '_blank');
      
    } catch (error) {
      console.error('One-click buy failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleOneClickBuy}
      disabled={isLoading}
      className="btn-secondary w-full py-2 px-4 rounded-lg text-sm disabled:opacity-50"
    >
      {isLoading ? 'Loading...' : `Buy ${amount} ${currency} of ${asset}`}
    </button>
  );
} 