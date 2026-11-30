// AI Project Architect types

export type MessageRole = 'user' | 'assistant' | 'system';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: number;
}

export interface SprintPhase {
  phase: number;
  label: string;
  days: string;
  tasks: string[];
}

export interface ArchitectureBlueprint {
  sessionId: string;
  businessName: string;
  businessType: string;
  pages: string[];
  integrations: string[];
  lighthouseTarget: string;
  localSeoSchema: string[];
  whatsappRouting: boolean;
  sprintTimeline: SprintPhase[];
  quoteEstimate: string;
  generatedAt: number;
}

export interface CompetitorAudit {
  pageSpeedScore: number;
  localAvgScore: number;
  conversionUplift: string;
  mobileFrictionScore: string;
  keyGaps: string[];
}

export interface ArchitectSession {
  sessionId: string;
  messages: ChatMessage[];
  blueprint: ArchitectureBlueprint | null;
  competitorAudit: CompetitorAudit | null;
  activeTab: 'studio' | 'spec' | 'blueprint';
}
