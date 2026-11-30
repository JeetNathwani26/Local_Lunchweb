import type { ArchitectureBlueprint } from '@/types/architect';

export function exportBlueprintAsText(blueprint: ArchitectureBlueprint): string {
  const lines: string[] = [
    `LOCAL_LAUNCHWEB — ARCHITECTURE BLUEPRINT`,
    `Session: ${blueprint.sessionId}`,
    `Generated: ${new Date(blueprint.generatedAt).toLocaleString()}`,
    ``,
    `BUSINESS: ${blueprint.businessName} (${blueprint.businessType})`,
    ``,
    `PAGES (${blueprint.pages.length}):`,
    ...blueprint.pages.map((p) => `  • ${p}`),
    ``,
    `INTEGRATIONS:`,
    ...blueprint.integrations.map((i) => `  • ${i}`),
    ``,
    `LOCAL SEO SCHEMA:`,
    ...blueprint.localSeoSchema.map((s) => `  • ${s}`),
    ``,
    `PERFORMANCE TARGET: ${blueprint.lighthouseTarget}`,
    `WHATSAPP ROUTING: ${blueprint.whatsappRouting ? 'Enabled' : 'Disabled'}`,
    ``,
    `SPRINT TIMELINE (14 Days):`,
    ...blueprint.sprintTimeline.map(
      (phase) => `  Phase ${phase.phase}: ${phase.label} (${phase.days})\n    ${phase.tasks.join(', ')}`
    ),
    ``,
    `QUOTE ESTIMATE: ${blueprint.quoteEstimate}`,
  ];
  return lines.join('\n');
}

export function downloadBlueprint(blueprint: ArchitectureBlueprint): void {
  const text = exportBlueprintAsText(blueprint);
  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `blueprint-${blueprint.sessionId}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}
