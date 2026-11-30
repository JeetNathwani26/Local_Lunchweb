const STEPS = [
  { number: '01', label: 'Tell us', description: 'Share your business type, goals, and timeline. Our AI Architect scopes the project in minutes.' },
  { number: '02', label: 'Design & build', description: 'We design, build, and QA your site or app in a focused 14-day sprint.' },
  { number: '03', label: 'Launch & grow', description: 'Go live with SSL, Google indexing, and optional ongoing SEO or marketing support.' },
];

export default function ProcessTimeline() {
  return (
    <section id="process" className="py-20">
      <div className="mx-auto max-w-container px-6">
        <h2 className="text-h2-sm md:text-h2 font-light text-light-text dark:text-white mb-12">How it works</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.number} className="flex gap-5">
              <span className="font-mono text-micro text-brand-cyan mt-1 shrink-0">{s.number}</span>
              <div>
                <h3 className="text-h3 text-light-text dark:text-white">{s.label}</h3>
                <p className="mt-2 text-body text-light-muted dark:text-dark-muted">{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
