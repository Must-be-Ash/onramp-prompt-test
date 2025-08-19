"use client";

import { useState, useEffect } from "react";
import { useIsInitialized, useIsSignedIn, useEvmAddress, useSignInWithEmail, useVerifyEmailOTP, useSignOut } from "@coinbase/cdp-hooks";
import { SendTransaction } from "./send-transaction";

export function WalletAuth() {
  const { isInitialized } = useIsInitialized();
  const { isSignedIn } = useIsSignedIn();
  const { evmAddress } = useEvmAddress();
  const { signInWithEmail } = useSignInWithEmail();
  const { verifyEmailOTP } = useVerifyEmailOTP();
  const { signOut } = useSignOut();
  
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [flowId, setFlowId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Debug logging with useEffect to track changes
  useEffect(() => {
    console.log("WalletAuth State Changed:", {
      isInitialized,
      isSignedIn,
      evmAddress: evmAddress ? String(evmAddress) : null,
      flowId,
      timestamp: new Date().toISOString()
    });
  }, [isInitialized, isSignedIn, evmAddress, flowId]);

  // Additional debugging for CDP config
  useEffect(() => {
    console.log("CDP Config Check:", {
      projectId: process.env.NEXT_PUBLIC_CDP_PROJECT_ID,
      hasProjectId: !!process.env.NEXT_PUBLIC_CDP_PROJECT_ID,
      timestamp: new Date().toISOString()
    });
  }, []);

  if (!isInitialized) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-300">Loading wallet...</div>
        <div className="text-xs text-gray-500 mt-2">
          Project ID: {process.env.NEXT_PUBLIC_CDP_PROJECT_ID ? 'Set' : 'Missing'}
        </div>
      </div>
    );
  }

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    try {
      console.log("Attempting to sign in with email:", email);
      const { flowId } = await signInWithEmail({ email });
      console.log("Sign in successful, flowId:", flowId);
      setFlowId(flowId);
    } catch (error) {
      console.error("Sign in failed:", error);
      setError(error instanceof Error ? error.message : "Sign in failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!flowId) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      console.log("Attempting to verify OTP:", otp);
      const { user } = await verifyEmailOTP({ flowId, otp });
      console.log("OTP verification successful, user:", user);
      setFlowId(null);
      setOtp("");
    } catch (error) {
      console.error("OTP verification failed:", error);
      setError(error instanceof Error ? error.message : "OTP verification failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      console.log("Attempting to sign out");
      await signOut();
      console.log("Sign out successful");
    } catch (error) {
      console.error("Sign out failed:", error);
      setError(error instanceof Error ? error.message : "Sign out failed");
    }
  };

  // Show sign in form when not signed in and no flow in progress
  if (!isSignedIn && !flowId) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium text-white">Embedded Wallet</h2>
        </div>
        
        {error && (
          <div className="bg-red-900/20 border border-red-500/30 p-3 rounded-lg">
            <p className="text-red-300 text-sm">{error}</p>
          </div>
        )}
        
        <form onSubmit={handleEmailSubmit} className="space-y-4">
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="glass-input w-full px-4 py-2 rounded-lg text-white placeholder-gray-400 focus:outline-none"
              required
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full py-2 px-4 rounded-lg text-sm disabled:opacity-50"
          >
            {isLoading ? "Sending..." : "Sign in"}
          </button>
        </form>
      </div>
    );
  }

  // Show OTP form when flow is in progress
  if (!isSignedIn && flowId) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium text-white">Embedded Wallet</h2>
        </div>
        
        {error && (
          <div className="bg-red-900/20 border border-red-500/30 p-3 rounded-lg">
            <p className="text-red-300 text-sm">{error}</p>
          </div>
        )}
        
        <form onSubmit={handleOtpSubmit} className="space-y-4">
          <div className="text-sm text-gray-300 mb-2">
            Enter the 6-digit code sent to {email}
          </div>
          <div>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6-digit code"
              maxLength={6}
              className="glass-input w-full px-4 py-2 rounded-lg text-white placeholder-gray-400 focus:outline-none text-center text-lg tracking-widest"
              required
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full py-2 px-4 rounded-lg text-sm disabled:opacity-50"
          >
            {isLoading ? "Verifying..." : "Verify Code"}
          </button>
        </form>
      </div>
    );
  }

  // Show signed in state
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium text-white">Embedded Wallet</h2>
      </div>
      
      {error && (
        <div className="bg-red-900/20 border border-red-500/30 p-3 rounded-lg">
          <p className="text-red-300 text-sm">{error}</p>
        </div>
      )}
      
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
          <span className="text-gray-300 text-sm">Wallet Connected</span>
        </div>
        
        {evmAddress && (
          <div className="bg-gray-800 p-3 rounded-lg">
            <div className="text-xs text-gray-400 mb-1">Address:</div>
            <code className="text-sm font-mono text-gray-200 break-all">
              {String(evmAddress)}
            </code>
          </div>
        )}
        
        <SendTransaction />
        
        <button
          onClick={handleSignOut}
          className="btn-secondary w-full py-2 px-4 rounded-lg text-sm"
        >
          Sign out
        </button>
      </div>
    </div>
  );
}