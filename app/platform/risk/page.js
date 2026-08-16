export const metadata = {
  title: 'Fraud & Risk — Etimaad',
  description: 'Identify suspicious patterns and financial risk in real-time',
};

export default function RiskPage() {
  const riskSignals = [
    {
      title: 'Transaction anomaly',
      description: 'Does the transaction differ significantly from historical behavior?',
    },
    {
      title: 'Velocity anomaly',
      description: 'Are transactions occurring unusually quickly or frequently?',
    },
    {
      title: 'Amount anomaly',
      description: 'Is the amount inconsistent with previous activity?',
    },
    {
      title: 'Network anomaly',
      description: 'Is the account connected to suspicious or unusual entities?',
    },
    {
      title: 'Behavioral anomaly',
      description: 'Has the account\'s behavior changed significantly?',
    },
  ];

  const riskScores = [
    { range: '0–30', label: 'Low Risk', color: 'bg-green-500/20 border-green-500/50' },
    { range: '31–70', label: 'Medium Risk', color: 'bg-yellow-500/20 border-yellow-500/50' },
    { range: '71–100', label: 'High Risk', color: 'bg-red-500/20 border-red-500/50' },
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
            Detect risk before it becomes a loss.
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Etimaad combines transaction intelligence, behavioral analysis and network-level signals to help identify suspicious financial activity.
          </p>
        </div>
      </section>

      {/* ═══ RISK ENGINE ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Processing Pipeline
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white">
              Risk Engine
            </h2>
          </div>

          {/* Risk Processing Flow */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-12">
            <div className="space-y-6">
              {[
                'Transaction',
                'Behavior Analysis',
                'Risk Signals',
                'AI Investigation',
                'Risk Score',
                'Explainable Decision',
              ].map((stage, idx) => (
                <div key={idx}>
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center">
                      <span className="text-blue-400 font-semibold text-sm">{String(idx + 1).padStart(2, '0')}</span>
                    </div>
                    <span className="text-white font-semibold flex-grow">{stage}</span>
                  </div>
                  {idx < 5 && <div className="ml-6 h-8 border-l border-blue-500/30"></div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ RISK SIGNALS ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Detection Signals
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white">
              Risk Signals
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {riskSignals.map((signal, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 hover:from-blue-500/20 hover:to-blue-500/10 transition-all duration-300"
              >
                <h3 className="text-lg font-semibold text-white mb-3">
                  {signal.title}
                </h3>
                <p className="text-sm text-slate-400">
                  {signal.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ RISK SCORE GAUGE ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Assessment
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white">
              Risk Score
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {riskScores.map((score, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-xl border ${score.color} bg-gradient-to-br from-white/10 to-white/5`}
              >
                <div className="text-center">
                  <p className="text-slate-400 text-sm mb-2">Score Range</p>
                  <p className="text-2xl font-bold text-white mb-4">{score.range}</p>
                  <p className="text-lg font-semibold text-white">{score.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ BOTTOM CTA ═══ */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-4xl font-light text-white mb-6">
            Understand the signals behind financial risk.
          </h2>
          <p className="text-lg text-slate-400 mb-10">
            Every risk score is backed by concrete, interpretable signals that help your team make informed decisions.
          </p>
          <a
            href="/developers"
            className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Build with Etimaad →
          </a>
        </div>
      </section>
    </div>
  );
}
