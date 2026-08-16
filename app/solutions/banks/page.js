export const metadata = {
  title: 'For Banks — Etimaad',
  description: 'Secure API exposure and financial infrastructure for banks',
};

export default function BanksPage() {
  const benefits = [
    {
      title: 'Standardized APIs',
      description: 'Expose financial information through a consistent developer interface.',
    },
    {
      title: 'Consent Management',
      description: 'Control and monitor customer authorization.',
    },
    {
      title: 'Third-Party Connectivity',
      description: 'Connect with fintech ecosystems without rebuilding your entire core banking environment.',
    },
    {
      title: 'Security Controls',
      description: 'Apply authentication, authorization and access policies at the API layer.',
    },
    {
      title: 'Monitoring & Auditability',
      description: 'Track API activity and important financial-data events.',
    },
  ];

  return (
    <div className="pt-20 min-h-screen bg-slate-950">
      {/* ═══ HERO SECTION ═══ */}
      <section className="py-32 bg-gradient-to-b from-slate-950 to-slate-900 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
            Solutions
          </p>
          <h1 className="text-5xl sm:text-6xl font-light tracking-tight text-white mb-6">
            Turn your banking infrastructure into an open-banking gateway.
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Etimaad provides banks with an API layer for securely exposing authorized financial data to approved third-party applications.
          </p>
        </div>
      </section>

      {/* ═══ WHY BANKS USE ETIMAAD ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Key Capabilities
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white mb-6">
              Why banks use Etimaad
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="p-8 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 hover:from-blue-500/20 hover:to-blue-500/10 transition-all duration-300 flex flex-col"
              >
                <div className="mb-4 w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm font-semibold">
                  {idx + 1}
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">
                  {benefit.title}
                </h3>
                <p className="text-sm text-slate-400 flex-grow">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ BANK WORKFLOW ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Architecture
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white">
              Bank Workflow
            </h2>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-12">
            <div className="space-y-6">
              {[
                { label: 'Bank Core', desc: 'Your banking system' },
                { label: 'Etimaad API Layer', desc: 'Standardized interface' },
                { label: 'Consent & Security', desc: 'Authorization control' },
                { label: 'Fintech / Partner', desc: 'Third-party apps' },
                { label: 'Customer Experience', desc: 'Better user journey' },
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center">
                      <span className="text-blue-400 font-semibold text-sm">{String(idx + 1).padStart(2, '0')}</span>
                    </div>
                    <div className="flex-grow">
                      <p className="text-white font-semibold">{item.label}</p>
                      <p className="text-slate-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                  {idx < 4 && <div className="ml-6 h-8 border-l border-blue-500/30 mt-2"></div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ BOTTOM CTA ═══ */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-950 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-4xl font-light text-white mb-6">
            Modernize your open-banking connectivity.
          </h2>
          <p className="text-lg text-slate-400 mb-10">
            Connect with Etimaad to expose your banking infrastructure securely to approved partners.
          </p>
          <a
            href="tel:+923432994277"
            className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Contact Sales →
          </a>
        </div>
      </section>
    </div>
  );
}
