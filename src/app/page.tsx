import { WalletAuth } from "@/components/wallet-auth";
import { OnrampSection } from "@/components/onramp-section";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass-card rounded-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-white mb-2">
            Embedded Wallets + Onramp demo
          </h1>
          <p className="text-gray-300 text-sm">
            Powered by Coinbase Developer Platform
          </p>
        </div>

        <WalletAuth />
        <OnrampSection />
      </div>
    </div>
  );
}
