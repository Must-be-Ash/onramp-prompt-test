# Coinbase Onramp Integration Setup

This project now includes Coinbase Onramp functionality alongside the embedded wallet. Follow these steps to complete the setup:

## 1. Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```bash
# Project ID from https://portal.cdp.coinbase.com
NEXT_PUBLIC_CDP_PROJECT_ID=your-project-id-here

# Secret API Key (server-side only)
CDP_SECRET_KEY=your-secret-api-key-here
CDP_SECRET_KEY_NAME=organizations/your-org/apiKeys/your-key-id
```

## 2. CDP Portal Configuration

### Create Secret API Key
1. Go to [CDP Portal](https://portal.cdp.coinbase.com)
2. Navigate to your project's **API Keys** tab
3. Select the **Secret API Keys** section
4. Click **Create API key**
5. Configure your key settings (IP allowlist recommended)
6. Download and securely store your API key

### Enable Secure Init
1. Navigate to your project in Portal
2. Go to the **Payments -> Onramp** tab
3. Toggle the **Enforce secure initialization** switch to **Enabled**

## 3. Features Included

### Embedded Wallet
- Email-based authentication
- Wallet creation and management
- Test transaction functionality
- Sign in/out functionality

### Onramp Integration
- **OnrampButton**: Opens Coinbase onramp with session token
- **OneClickBuy**: Quick purchase buttons for specific amounts
- **Session Token API**: Secure server-side token generation
- **JWT Authentication**: Proper CDP API authentication

## 4. How It Works

1. **User signs in** with email (creates embedded wallet)
2. **Wallet connects** and shows address
3. **Onramp section appears** with buy options
4. **User clicks buy** → generates session token → opens Coinbase onramp
5. **User completes purchase** → crypto sent to their wallet

## 5. Security Features

- ✅ Session tokens (mandatory after 7/31/2025)
- ✅ Server-side JWT generation
- ✅ Secret API keys never exposed to client
- ✅ Proper error handling
- ✅ Rate limiting protection

## 6. Testing

1. Start the development server: `npm run dev`
2. Sign in with your email
3. Verify wallet connection
4. Test the onramp buttons
5. Check console for any errors

## 7. Documentation

The onramp documentation is installed in `doc/onramp/onramp/` and includes:
- `secure-init.md` - Session token requirements
- `intro.md` - API authentication setup
- `countries-and-currencies.md` - Regional support
- `generating-onramp-url.md` - URL generation
- And many more...

## 8. Next Steps

For production deployment:
1. Set environment variables in your hosting platform
2. Configure domain whitelist in CDP dashboard
3. Test with real transactions
4. Implement transaction status monitoring
5. Add location validation for global users

## Support

- **CDP Portal**: https://portal.cdp.coinbase.com
- **Documentation**: https://docs.cdp.coinbase.com/onramp-offramp/docs
- **Discord**: https://discord.com/invite/cdp (join #onramp channel) 