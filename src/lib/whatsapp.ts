// WhatsApp deep-link formatter
const WA_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '15550192834';

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${WA_NUMBER}?text=${encoded}`;
}

export function pricingWhatsAppLink(planLabel: string): string {
  return buildWhatsAppLink(
    `Hi! I'm interested in your ${planLabel} plan. Can you help me get started?`
  );
}

export function architectEscalationLink(sessionId: string, summary: string): string {
  return buildWhatsAppLink(
    `Hi! I've been using the AI Project Architect (Session ${sessionId}). Here's my project summary:\n\n${summary}\n\nI'd like to speak with a senior dev to proceed.`
  );
}

export function quoteWhatsAppLink(businessType: string, tier: string): string {
  return buildWhatsAppLink(
    `Hi! I'd like a quote for a ${tier} project for my ${businessType} business.`
  );
}
