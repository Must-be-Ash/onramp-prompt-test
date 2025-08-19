import { generateOnrampUrl } from '@/lib/auth';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const params = await request.json();
    
    // Generate onramp URL with session token
    const onrampUrl = await generateOnrampUrl(params);
    
    return NextResponse.json({ url: onrampUrl });
    
  } catch (error) {
    console.error('Onramp URL generation failed:', error);
    return NextResponse.json(
      { error: 'Failed to generate onramp URL' },
      { status: 500 }
    );
  }
} 