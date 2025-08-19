#!/bin/bash

echo "Updating .env.local file with correct variable names..."

# Create a backup
cp .env.local .env.local.backup

# Update the file with correct variable names
cat > .env.local << 'EOF'
# CDP API Configuration
# Get these from https://portal.cdp.coinbase.com

# Your CDP Project ID (already configured in the app)
CDP_PROJECT_ID=cb407991-0e6c-487f-a93d-6375c53152c3
NEXT_PUBLIC_CDP_PROJECT_ID=cb407991-0e6c-487f-a93d-6375c53152c3

# CDP Secret API Key (required for session token generation)
# Create a Secret API Key in CDP Portal -> API Keys -> Secret API Keys
# Format: organizations/{org_id}/apiKeys/{key_id}
# You need to replace 'your-org-id' with your actual organization ID from CDP Portal
CDP_SECRET_KEY_NAME=organizations/your-org-id/apiKeys/9010fa68-c00a-4502-bbc2-c7874b439126

# Base64 encoded private key (this is the format you received)
CDP_SECRET_KEY=TnGusqODVA+myffQ4eSBoCN/WRM0UdAjqq9zox9Py9PubSczieIU+dgg9uKEptdRm4OhPc1iii/QDIhzJhY+PA==

# Next.js Configuration (generate a secure random string)
NEXTAUTH_SECRET="oxq1nidEc0yjkGdysvCrJM5Z1UV6625hvprsguz+mjg="
NEXTAUTH_URL=http://localhost:3000
EOF

echo "✅ .env.local updated!"
echo ""
echo "⚠️  IMPORTANT: You need to update CDP_SECRET_KEY_NAME with your actual organization ID"
echo "   Go to https://portal.cdp.coinbase.com and find your organization ID"
echo "   Replace 'your-org-id' in the CDP_SECRET_KEY_NAME variable"
echo ""
echo "   Current format: organizations/your-org-id/apiKeys/9010fa68-c00a-4502-bbc2-c7874b439126"
echo "   Should be: organizations/ACTUAL-ORG-ID/apiKeys/9010fa68-c00a-4502-bbc2-c7874b439126" 