export const metadata = {
  title: 'Consent & Privacy — Etimaad',
  description: 'Privacy-first consent management for financial data',
};

export default function ConsentPage() {
  const lifecycleSteps = [
    {
      number: '01',
      title: 'Request',
      description: 'A fintech or service requests access to specific financial information.',
    },
    {
      number: '02',
      title: 'Authorize',
      description: 'The customer reviews and approves the requested permissions.',
    },
    {
      number: '03',
      title: 'Validate',
      description: 'Etimaad validates the consent before allowing access.',
    },
    {
      number: '04',
      title: 'Access',
      description: 'Only the approved data scope becomes available.',
    },
    {
      number: '05',
      title: 'Monitor',
      description: 'Consent activity is continuously tracked.',
    },
    {
      number: '06',
      title: 'Revoke',
      description: 'Customers can withdraw access when they choose.',
    },
  ];

  const permissions = [
    'Account information',
    'Balance information',
    'Transaction history',
    'Payment information',
    'Account identity',
    'Consent duration',
    'Data scope',
    'Third-party access',
  ];

  return (
    <div className="pt-20 min-h-screen bg-slate-950">
      {/* ═══ HERO SECTION ═══ */}
      <section className="py-32 bg-gradient-to-b from-slate-950 to-slate-900 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
            Platform
          </p>
          <h1 className="text-5xl sm:text-6xl font-light tracking-tight text-white mb-6">
            The customer stays in control.
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Etimaad makes consent a first-class part of open banking. Customers decide what information can be accessed, who can access it and how long that permission remains valid.
          </p>
        </div>
      </section>

      {/* ═══ CONSENT LIFECYCLE ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Lifecycle
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white">
              Consent Journey
            </h2>
          </div>

          {/* Lifecycle Flow */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {lifecycleSteps.map((step, idx) => (
              <div key={idx}>
                <div className="p-6 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 transition-all duration-300 h-full flex flex-col">
                  <div className="mb-4 w-10 h-10 rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center">
                    <span className="text-blue-400 font-semibold text-sm">{step.number}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-400 flex-grow">
                    {step.description}
                  </p>
                </div>
                {idx < lifecycleSteps.length - 1 && (
                  <div className="hidden lg:flex justify-center mt-6">
                    <div className="text-blue-400/50 text-2xl">↓</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PERMISSION CONTROLS ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              What Customers Control
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white mb-6">
              Permission Controls
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Customers decide exactly what data can be accessed and for how long.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {permissions.map((permission, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 hover:from-blue-500/20 hover:to-blue-500/10 transition-all duration-300 flex items-center gap-4"
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/30 border border-blue-500/50 flex items-center justify-center">
                  <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-white font-medium">{permission}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PRIVACY PRINCIPLE ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-8">
            Core Principle
          </p>
          <h2 className="text-5xl sm:text-6xl font-light text-white mb-12">
            No consent. No access.
          </h2>
          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
            Etimaad is designed around explicit authorization rather than unrestricted access to financial information. Every access requires a reason, a permission and a trace.
          </p>

          {/* Visual representation */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-8">
            <div className="space-y-6">
              <div className="flex items-center gap-4 justify-center">
                <div className="text-center flex-1">
                  <div className="text-red-400/60 text-4xl mb-2">✗</div>
                  <p className="text-slate-400 text-sm">Unrestricted access</p>
                  <p className="text-slate-500 text-xs mt-1">High risk</p>
                </div>
                <div className="text-slate-500">vs</div>
                <div className="text-center flex-1">
                  <div className="text-green-400 text-4xl mb-2">✓</div>
                  <p className="text-white text-sm font-medium">Explicit consent</p>
                  <p className="text-slate-400 text-xs mt-1">Customer controlled</p>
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
            Privacy built into open banking.
          </h2>
          <p className="text-lg text-slate-400 mb-10">
            Understand how Etimaad's consent architecture works behind the scenes.
          </p>
          <a
            href="/platform/security"
            className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Explore Security →
          </a>
        </div>
      </section>
    </div>
  );
}
