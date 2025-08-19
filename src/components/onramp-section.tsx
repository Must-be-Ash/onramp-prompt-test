"use client";

import { useEvmAddress } from "@coinbase/cdp-hooks";
import { OnrampButton } from "./onramp-button";
import { OneClickBuy } from "./one-click-buy";

export function OnrampSection() {
  const { evmAddress } = useEvmAddress();

  // Don't show onramp section if no wallet is connected
  if (!evmAddress) {
    return null;
  }

  return (
    <div className="mt-8 pt-6 border-t border-white/10">
      <h3 className="text-lg font-medium text-white mb-4">Buy Crypto</h3>
      <div className="space-y-3">
        <OnrampButton 
          walletAddress={String(evmAddress)}
        />
        
        <div className="text-sm text-gray-400 text-center">or</div>
        
        <div className="space-y-2">
          <OneClickBuy 
            walletAddress={String(evmAddress)}
            asset="USDC" 
            amount={10} 
            currency="USD" 
          />
          <OneClickBuy 
            walletAddress={String(evmAddress)}
            asset="ETH" 
            amount={50} 
            currency="USD" 
          />
        </div>
      </div>
    </div>
  );
} 