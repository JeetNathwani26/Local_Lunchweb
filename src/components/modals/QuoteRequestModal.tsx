'use client';
import { useState } from 'react';
import PillButton from '../ui/PillButton';

interface Props { onClose?: () => void }

export default function QuoteRequestModal({ onClose }: Props) {
  const [form, setForm] = useState({ businessName: '', businessType: '', budget: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    const res = await fetch('/api/quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    setStatus(res.ok ? 'success' : 'error');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-card border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-navy p-8">
        <h2 className="text-h3 text-light-text dark:text-white mb-6">Get a quote</h2>
        {status === 'success' ? (
          <p className="text-status-live text-body">✓ Quote request received! We'll be in touch via WhatsApp shortly.</p>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            {(['businessName', 'businessType', 'budget'] as const).map((field) => (
              <input
                key={field}
                required={field !== 'budget'}
                placeholder={{ businessName: 'Business name', businessType: 'Business type (e.g., Cafe, Gym)', budget: 'Budget (optional)' }[field]}
                value={form[field]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                className="w-full rounded-panel border border-light-border dark:border-dark-border bg-transparent px-4 py-3 text-body outline-none focus:border-brand-cyan"
              />
            ))}
            <textarea
              rows={3}
              placeholder="Tell us about your project..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-panel border border-light-border dark:border-dark-border bg-transparent px-4 py-3 text-body outline-none focus:border-brand-cyan resize-none"
            />
            <div className="flex gap-3">
              <PillButton type="submit" disabled={status === 'loading'} className="flex-1 justify-center">
                {status === 'loading' ? 'Sending…' : 'Send quote request'}
              </PillButton>
              {onClose && <PillButton variant="ghost" type="button" onClick={onClose}>Cancel</PillButton>}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
