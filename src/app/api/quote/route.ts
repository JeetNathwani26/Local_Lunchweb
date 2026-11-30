import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { businessName, businessType, budget, message } = body;

  if (!businessName || !businessType) {
    return NextResponse.json({ error: 'businessName and businessType are required.' }, { status: 400 });
  }

  // Forward to optional webhook (CRM / Slack)
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (webhookUrl) {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ businessName, businessType, budget, message, receivedAt: new Date().toISOString() }),
    }).catch(() => null);
  }

  return NextResponse.json({ success: true, message: 'Quote request received. We\'ll be in touch via WhatsApp within 1 business hour.' });
}
