export const metadata = {
  title: 'How Etimaad Works — Etimaad',
  description: 'The Etimaad Open Banking API architecture and integration flow',
};

export default function HowItWorksPage() {
  const journeySteps = [
    { number: '01', title: 'Customer', description: 'Customer chooses to connect a financial service.' },
    { number: '02', title: 'Consent', description: 'Customer approves specific data permissions.' },
    { number: '03', title: 'Etimaad', description: 'Etimaad validates consent and establishes the authorized connection.' },
    { number: '04', title: 'Bank', description: 'The relevant financial institution provides the authorized information.' },
    { number: '05', title: 'Intelligence', description: 'Etimaad normalizes and analyzes the data.' },
    { number: '06', title: 'Application', description: 'The fintech, merchant or service receives the permitted information.' },
    { number: '07', title: 'Customer', description: 'The customer gets a better financial experience.' },
  ];

  return (
    <div className="pt-20 min-h-screen bg-slate-950">
      {/* ═══ HERO SECTION ═══ */}
      <section className="py-32 bg-gradient-to-b from-slate-950 to-slate-900 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
            Architecture
          </p>
          <h1 className="text-5xl sm:text-6xl font-light tracking-tight text-white mb-6">
            From customer consent to intelligent financial data.
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            A complete journey through how Etimaad connects banks, fintechs, merchants and customers through secure, consent-driven infrastructure.
          </p>
        </div>
      </section>

      {/* ═══ INTERACTIVE JOURNEY ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-8">
            {journeySteps.map((step, idx) => (
              <div key={idx} className="relative">
                <div className="flex gap-8">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-20 w-20 rounded-full bg-gradient-to-br from-blue-500/40 to-blue-500/20 border border-blue-500/50 shadow-lg shadow-blue-500/20">
                      <span className="text-blue-300 font-semibold text-lg">{step.number}</span>
                    </div>
                  </div>
                  <div className="flex-grow pt-4">
                    <h3 className="text-2xl font-semibold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-lg text-slate-400">
                      {step.description}
                    </p>
                  </div>
                </div>
                {idx < journeySteps.length - 1 && (
                  <div className="ml-10 mt-4 mb-4">
                    <svg className="w-6 h-6 text-blue-400/60 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CORE IDEA ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-8">
            Foundation
          </p>
          <h2 className="text-5xl sm:text-6xl font-light text-white mb-16">
            Core Idea
          </h2>

          <div className="space-y-12">
            <div className="bg-white/5 border border-white/10 rounded-xl p-12">
              <div className="space-y-6 text-center">
                <div>
                  <p className="text-slate-400 uppercase text-xs tracking-widest mb-2">Layer 1</p>
                  <p className="text-2xl font-light text-white">Banks hold the data.</p>
                </div>
                <div className="text-blue-400 text-3xl">↓</div>
                <div>
                  <p className="text-slate-400 uppercase text-xs tracking-widest mb-2">Layer 2</p>
                  <p className="text-2xl font-light text-white">Customers control the permission.</p>
                </div>
                <div className="text-blue-400 text-3xl">↓</div>
                <div>
                  <p className="text-slate-400 uppercase text-xs tracking-widest mb-2">Layer 3</p>
                  <p className="text-2xl font-light text-white">Etimaad connects the ecosystem.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ BOTTOM CTA ═══ */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-950 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-4xl font-light text-white mb-6">
            See how Etimaad connects your financial ecosystem.
          </h2>
          <p className="text-lg text-slate-400 mb-10">
            Explore the platform capabilities or start building with our APIs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/platform/apis"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Explore Platform →
            </a>
            <a
              href="/developers"
              className="px-8 py-3 border border-blue-600 text-blue-400 rounded-lg hover:bg-blue-600/10 transition-colors font-medium"
            >
              Start Building →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
