"use client";

import { useState } from "react";
import { useSendEvmTransaction, useEvmAddress } from "@coinbase/cdp-hooks";

export function SendTransaction() {
  const { sendEvmTransaction } = useSendEvmTransaction();
  const { evmAddress } = useEvmAddress();
  const [isLoading, setIsLoading] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);

  const handleSendTestTransaction = async () => {
    if (!evmAddress) return;
    
    setIsLoading(true);
    setTxHash(null);
    
    try {
      const result = await sendEvmTransaction({
        evmAccount: evmAddress,
        transaction: {
          to: evmAddress, // Send to self for testing
         value: 1000000000000000n, // 0.001 ETH in wei
          chainId: 84532, // Base Sepolia testnet
          type: "eip1559",
        },
        network: "base-sepolia",
      });
      
      setTxHash(result.transactionHash);
    } catch (error) {
      console.error("Transaction failed:", error);
      alert("Transaction failed: " + (error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  if (!evmAddress) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h3 className="text-md font-medium text-white">Test Transaction</h3>
      
      <div className="space-y-3">
        <div className="text-sm text-gray-400">
          Send 0.001 ETH to yourself on Base Sepolia testnet
        </div>
        
        <button
          onClick={handleSendTestTransaction}
          disabled={isLoading}
          className="btn-primary w-full py-2 px-4 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Sending..." : "Send Test Transaction"}
        </button>
        
        {txHash && (
          <div className="bg-gray-800 p-3 rounded-lg">
            <div className="text-xs text-gray-400 mb-1">Transaction Hash:</div>
            <code className="text-sm font-mono text-gray-200 break-all">
              {txHash}
            </code>
            <div className="mt-2">
              <a
                href={`https://sepolia.basescan.org/tx/${txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-gray-400 hover:text-gray-300 underline"
              >
                View on BaseScan →
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}