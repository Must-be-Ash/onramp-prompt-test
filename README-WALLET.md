# Coinbase Embedded Wallets Integration

This Next.js application now includes Coinbase Embedded Wallets integration.

## 🚀 Quick Start

1. **Get your CDP Project ID:**
   - Visit [CDP Portal](https://portal.cdp.coinbase.com/products/embedded-wallets)
   - Create a new project or use an existing one
   - Copy your Project ID

2. **Update Environment Variables:**
   - The `.env.local` file already has a Project ID configured
   - Replace `NEXT_PUBLIC_CDP_PROJECT_ID` with your actual Project ID if needed

3. **Configure CORS (CRITICAL):**
   - Visit [CDP CORS Settings](https://portal.cdp.coinbase.com/products/embedded-wallets/cors)
   - Add your development origin: `http://localhost:3000`
   - Add your production origins when deploying

4. **Start the Development Server:**
   ```bash
   npm run dev
   ```

5. **Test the Integration:**
   - Open [http://localhost:3000](http://localhost:3000)
   - Click the "Sign In" button in the Embedded Wallet section
   - Sign in with your email to create/access your wallet
   - Once connected, you'll see your wallet address
   - Try the test transaction feature (sends 0.001 ETH to yourself on Base Sepolia)

## 🏗️ What's Included

- **CDP Provider Setup**: Configured in `src/components/cdp-provider.tsx`
- **Wallet Authentication**: Pre-built auth button with custom UI in `src/components/wallet-auth.tsx`
- **Transaction Example**: Simple self-send transaction in `src/components/send-transaction.tsx`
- **Next.js App Router**: Proper SSR handling with client components

## 📁 Documentation

Comprehensive documentation is available in the `doc/embedded-wallet/` directory:
- `wallet/quickstart.md` - Getting started guide
- `wallet/react-components.md` - Pre-built UI components
- `wallet/react-hooks.md` - Custom hook implementations
- `wallet/cors-configuration.md` - CORS setup guide
- `wallet/embedded-wallets.md` - Core functionality

## 🛠️ Development Notes

- All CDP components use `"use client"` directive for Next.js App Router compatibility
- TypeScript target set to ES2020 for BigInt support
- Development debugging is enabled in the CDP config
- Test transactions use Base Sepolia testnet (Chain ID: 84532)

## 🌐 Networks

The integration is configured for:
- **Base Sepolia** (testnet) - Chain ID: 84532
- **Base Mainnet** - Chain ID: 8453 (for production)

## 📞 Support

- [CDP Documentation](https://docs.cdp.coinbase.com/embedded-wallets/docs)
- [CDP Portal](https://portal.cdp.coinbase.com)
- Local documentation in `doc/embedded-wallet/wallet/`