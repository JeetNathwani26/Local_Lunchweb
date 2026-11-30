import type { Metadata } from 'next';
import FullscreenArchitectStudio from '@/components/architect/FullscreenArchitectStudio';

export const metadata: Metadata = {
  title: 'AI Project Architect — Local_launchweb',
  description: 'Scope your project, benchmark competitors, and get a transparent architecture blueprint in minutes.',
};

export default function ArchitectPage() {
  return <FullscreenArchitectStudio />;
}
