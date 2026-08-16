export const metadata = {
  title: 'AI Intelligence — Etimaad',
  description: 'Turn financial data into explainable financial intelligence',
};

export default function IntelligencePage() {
  const agents = [
    {
      name: 'Fraud Intelligence',
      description: 'Analyzes transaction patterns and produces explainable risk signals.',
    },
    {
      name: 'Account Health',
      description: 'Evaluates account behavior and identifies patterns that may require attention.',
    },
    {
      name: 'Consent Intelligence',
      description: 'Checks whether requested access is valid and consistent with the customer\'s authorization.',
    },
    {
      name: 'Network Intelligence',
      description: 'Looks beyond individual transactions to identify unusual relationships across accounts and institutions.',
    },
    {
      name: 'Graph Intelligence',
      description: 'Maps relationships between financial entities to uncover complex behavioral patterns.',
    },
  ];

  const signals = [
    'Unusual transaction velocity',
    'New beneficiary',
    'Geographic anomaly',
    'Abnormal transaction amount',
    'Network relationship detected',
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
            Turn financial data into intelligence.
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Etimaad adds an intelligence layer on top of open-banking data to help identify unusual activity, understand account health and investigate transaction risks.
          </p>
        </div>
      </section>

      {/* ═══ AI AGENTS ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Intelligence Engines
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white mb-6">
              AI Agents
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Specialized AI agents that analyze financial data from different perspectives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {agents.map((agent, idx) => (
              <div
                key={idx}
                className="group p-8 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 hover:from-blue-500/20 hover:to-blue-500/10 transition-all duration-300 flex flex-col cursor-pointer"
              >
                <div className="mb-4 w-12 h-12 rounded-lg bg-blue-500/20 group-hover:bg-blue-500/30 transition-colors flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-blue-400/40 border border-blue-400/60"></div>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-blue-300 transition-colors">
                  {agent.name}
                </h3>
                <p className="text-sm text-slate-400 flex-grow">
                  {agent.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ EXPLAINABLE AI ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Transparency
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white">
              Explainable AI
            </h2>
          </div>

          {/* Risk Example */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-12">
            <div className="space-y-8">
              {/* Risk Score */}
              <div className="border-b border-white/10 pb-8">
                <div className="flex items-baseline gap-4 mb-6">
                  <span className="text-5xl font-bold text-white">87</span>
                  <span className="text-xl text-red-400 font-medium">High</span>
                </div>
                <p className="text-slate-400">Risk Score</p>
              </div>

              {/* Contributing Signals */}
              <div>
                <h3 className="text-white font-semibold mb-6 text-lg">Contributing Signals</h3>
                <div className="space-y-3">
                  {signals.map((signal, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-2 h-2 rounded-full bg-red-400/60"></div>
                      <span className="text-slate-300">{signal}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why This Matters */}
              <div className="border-t border-white/10 pt-8">
                <h3 className="text-white font-semibold mb-4 text-lg">Why This Matters</h3>
                <p className="text-slate-400">
                  Etimaad helps teams understand why a transaction or account received a particular risk signal. Rather than showing unexplained scores, every risk decision is backed by concrete, interpretable signals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ BOTTOM CTA ═══ */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-950 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-4xl font-light text-white mb-6">
            Intelligent financial analysis.
          </h2>
          <p className="text-lg text-slate-400 mb-10">
            See how Etimaad combines transaction intelligence with behavioral analysis to produce explainable risk signals.
          </p>
          <a
            href="/platform/risk"
            className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Explore Fraud & Risk →
          </a>
        </div>
      </section>
    </div>
  );
}
