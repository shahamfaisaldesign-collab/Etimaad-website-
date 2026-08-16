export const metadata = {
  title: 'For Customers — Etimaad',
  description: 'Control your financial data and get personalized insights',
};

export default function CustomersPage() {
  const controls = [
    {
      icon: '👤',
      title: 'Who gets access',
      description: 'See which application is requesting your information.',
    },
    {
      icon: '📊',
      title: 'What they can access',
      description: 'Understand exactly which data categories you\'re sharing.',
    },
    {
      icon: '⏱️',
      title: 'How long they can access it',
      description: 'Review the duration of your authorization.',
    },
    {
      icon: '🔄',
      title: 'When access changes',
      description: 'Monitor and revoke permissions when necessary.',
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
            Your financial data. Your permission. Your choice.
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Etimaad helps customers securely share financial information with trusted services without giving up control over their data.
          </p>
        </div>
      </section>

      {/* ═══ WHAT YOU CONTROL ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Your Rights
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white mb-6">
              What you control
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {controls.map((control, idx) => (
              <div
                key={idx}
                className="p-8 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 hover:from-blue-500/20 hover:to-blue-500/10 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{control.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-3">
                  {control.title}
                </h3>
                <p className="text-sm text-slate-400">
                  {control.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ EXAMPLE SCENARIO ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Example
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white">
              How it works
            </h2>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-12">
            <div className="mb-8">
              <h3 className="text-2xl font-semibold text-white mb-6">Fintech App</h3>
              <p className="text-slate-400 mb-4">Requesting access to:</p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-slate-300">
                  <span className="text-green-400">✓</span> Account information
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <span className="text-green-400">✓</span> Balance
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <span className="text-green-400">✓</span> Transaction history
                </div>
              </div>
              <p className="text-slate-400 text-sm mb-8">
                <span className="font-semibold text-white">Access duration:</span> 90 days
              </p>
            </div>

            <div className="border-t border-white/10 pt-8">
              <h3 className="text-white font-semibold mb-6">You decide:</h3>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 px-6 py-3 bg-green-600/20 border border-green-600/50 text-green-400 rounded-lg hover:bg-green-600/30 transition-colors font-medium">
                  Allow Access
                </button>
                <button className="flex-1 px-6 py-3 bg-red-600/20 border border-red-600/50 text-red-400 rounded-lg hover:bg-red-600/30 transition-colors font-medium">
                  Decline
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ PRIVACY MESSAGE ═══ */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-950">
        <div className="max-w-3xl mx-auto text-center px-6">
          <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-8">
            Our Principle
          </p>
          <h2 className="text-4xl sm:text-5xl font-light text-white mb-6">
            Open banking should open possibilities — not compromise privacy.
          </h2>
          <p className="text-lg text-slate-400">
            Etimaad is built around the idea that your financial data is yours. You decide who sees it, what they see, and for how long.
          </p>
        </div>
      </section>
    </div>
  );
}
