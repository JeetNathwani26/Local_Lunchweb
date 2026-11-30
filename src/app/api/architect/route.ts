import { NextRequest } from 'next/server';

// Deterministic fallback mock — works without an API key
function buildMockBlueprint(input: string) {
  return {
    pages: ['Home', 'Services', 'About', 'Contact', 'Booking'],
    integrations: ['WhatsApp Lead Routing', 'Cal.com Booking', 'Google Analytics 4', 'Google Search Console'],
    lighthouseTarget: '100/100',
    localSeoSchema: ['LocalBusiness', 'ProfessionalService', 'FAQPage'],
    whatsappRouting: true,
    sprintTimeline: [
      { phase: 1, label: 'Discovery & Design', days: 'Days 1–4', tasks: ['Brand brief', 'Wireframes', 'Color & type tokens'] },
      { phase: 2, label: 'Build & Integrate', days: 'Days 5–11', tasks: ['Component build', 'WhatsApp hooks', 'SEO schema'] },
      { phase: 3, label: 'QA, Launch & Handoff', days: 'Days 12–14', tasks: ['Lighthouse audit', 'Domain & SSL', 'Analytics'] },
    ],
    quoteEstimate: '$499 one-time (Website Creation)',
    competitorAudit: {
      pageSpeedScore: 71,
      localAvgScore: 58,
      conversionUplift: '+38%',
      mobileFrictionScore: 'High',
      keyGaps: ['No WhatsApp booking', 'Missing Local SEO schema', 'Slow mobile load (3.2s avg)'],
    },
  };
}

export async function POST(req: NextRequest) {
  const { messages, sessionId } = await req.json();
  const lastUserMessage = (messages as { role: string; content: string }[])
    .filter((m) => m.role === 'user')
    .at(-1)?.content ?? '';

  const apiKey = process.env.OPENAI_API_KEY;

  // ── Live OpenAI path ──────────────────────────────────────────────────────
  if (apiKey) {
    const { OpenAI } = await import('openai');
    const openai = new OpenAI({ apiKey });

    const systemPrompt = `You are the Local_launchweb AI Project Architect. You scope websites, apps, local SEO, and marketing campaigns for local businesses. Always respond with structured JSON matching the ArchitectureBlueprint schema: { pages, integrations, lighthouseTarget, localSeoSchema, whatsappRouting, sprintTimeline, quoteEstimate, competitorAudit }.`;

    const stream = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      stream: true,
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages,
      ],
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          const text = chunk.choices[0]?.delta?.content ?? '';
          if (text) controller.enqueue(encoder.encode(text));
        }
        controller.close();
      },
    });

    return new Response(readable, {
      headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' },
    });
  }

  // ── Fallback mock path ────────────────────────────────────────────────────
  const mock = buildMockBlueprint(lastUserMessage);
  const reply = `Here's your architecture blueprint for Session #${sessionId}:\n\n${JSON.stringify(mock, null, 2)}`;
  return new Response(reply, { headers: { 'Content-Type': 'text/plain' } });
}
