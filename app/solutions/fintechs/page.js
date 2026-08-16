export const metadata = {
  title: 'For Fintechs — Etimaad',
  description: 'Connect to financial infrastructure and build smarter applications',
};

export default function FintechsPage() {
  const useCases = [
    {
      title: 'Personal Finance',
      description: 'Create applications that help customers understand their financial position.',
    },
    {
      title: 'Credit & Lending',
      description: 'Use authorized transaction information to support financial assessment workflows.',
    },
    {
      title: 'Financial Analytics',
      description: 'Transform transaction data into useful financial insights.',
    },
    {
      title: 'Payments',
      description: 'Connect payment-related workflows to financial applications.',
    },
    {
      title: 'Risk & Fraud',
      description: 'Add financial intelligence to existing risk systems.',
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
            Build financial products without building every bank connection yourself.
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Etimaad gives fintech developers a standardized interface for connecting authorized financial data to their applications.
          </p>
        </div>
      </section>

      {/* ═══ BUILD WITH ETIMAAD ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Use Cases
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white mb-6">
              Build with Etimaad
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {useCases.map((useCase, idx) => (
              <div
                key={idx}
                className="p-8 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 hover:from-blue-500/20 hover:to-blue-500/10 transition-all duration-300 flex flex-col"
              >
                <div className="mb-4 w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm font-semibold">
                  {idx + 1}
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">
                  {useCase.title}
                </h3>
                <p className="text-sm text-slate-400 flex-grow">
                  {useCase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DEVELOPER EXPERIENCE ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Integration
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white">
              Developer Experience
            </h2>
          </div>

          {/* API Endpoints */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-8 mb-12">
            <p className="text-slate-400 text-sm uppercase tracking-widest mb-6 text-center">
              Core Endpoints
            </p>
            <div className="space-y-2 font-mono text-sm text-blue-300 text-center">
              <div className="text-green-400">POST /consents</div>
              <div className="text-green-400">GET /accounts</div>
              <div className="text-green-400">GET /balances</div>
              <div className="text-green-400">GET /transactions</div>
              <div className="text-green-400">GET /payments</div>
            </div>
          </div>

          {/* Integration Benefit */}
          <div className="text-center">
            <p className="text-xl text-white font-light mb-4">
              One integration
            </p>
            <p className="text-blue-400 text-lg mb-4">↓</p>
            <p className="text-xl text-white font-light">
              Multiple banking connections
            </p>
          </div>
        </div>
      </section>

      {/* ═══ BOTTOM CTA ═══ */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-950 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-4xl font-light text-white mb-6">
            Start building with Etimaad APIs.
          </h2>
          <p className="text-lg text-slate-400 mb-10">
            Connect to authorized financial data through standardized, secure APIs.
          </p>
          <a
            href="/developers"
            className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Go to Developers →
          </a>
        </div>
      </section>
    </div>
  );
}
