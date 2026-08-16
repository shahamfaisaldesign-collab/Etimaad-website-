export const metadata = {
  title: 'Open Banking APIs — Etimaad',
  description: 'Secure, FAPI-conformant APIs for financial data connectivity',
};

export default function APIsPage() {
  const apis = [
    {
      name: 'Account Information API',
      description: 'Access authorized account information, balances and account details through a standardized interface.',
    },
    {
      name: 'Transaction API',
      description: 'Retrieve authorized transaction data and transform fragmented banking data into a consistent format.',
    },
    {
      name: 'Payment Information API',
      description: 'Connect payment-related information to applications and financial workflows.',
    },
    {
      name: 'Account Verification',
      description: 'Verify account ownership and essential account information before initiating financial workflows.',
    },
    {
      name: 'Consent API',
      description: 'Manage customer permissions and control exactly what data can be accessed, by whom and for how long.',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Customer gives consent',
      description: 'The customer authorizes access to specific financial information.',
    },
    {
      number: '02',
      title: 'Etimaad validates the consent',
      description: 'The platform verifies the permission and its scope.',
    },
    {
      number: '03',
      title: 'Etimaad connects to the bank',
      description: 'The API layer securely communicates with the relevant banking institution.',
    },
    {
      number: '04',
      title: 'Data is normalized',
      description: 'Different banking formats are transformed into a consistent API response.',
    },
    {
      number: '05',
      title: 'The authorized application receives the data',
      description: 'Only permitted information is exposed to the requesting fintech or business.',
    },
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
            One API layer. Connected financial data.
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Etimaad gives banks, fintechs and businesses a secure, consent-driven way to access and work with financial data through standardized APIs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#apis"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Explore APIs
            </a>
            <a
              href="/resources/api-docs"
              className="px-8 py-3 border border-blue-600 text-blue-400 rounded-lg hover:bg-blue-600/10 transition-colors font-medium"
            >
              View Documentation
            </a>
          </div>
        </div>
      </section>

      {/* ═══ WHAT ETIMAAD PROVIDES ═══ */}
      <section id="apis" className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              API Categories
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white mb-6">
              What Etimaad provides
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Five core APIs that handle the complete financial data lifecycle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {apis.map((api, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 hover:from-blue-500/20 hover:to-blue-500/10 transition-all duration-300"
              >
                <div className="mb-4 w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm font-semibold">
                  {idx + 1}
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">
                  {api.name}
                </h3>
                <p className="text-sm text-slate-400">
                  {api.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Architecture
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white mb-6">
              How it works
            </h2>
          </div>

          {/* Flow Visualization */}
          <div className="space-y-8">
            {steps.map((step, idx) => (
              <div key={idx} className="flex gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-500/20 border border-blue-500/50">
                    <span className="text-blue-400 font-semibold text-lg">{step.number}</span>
                  </div>
                </div>
                <div className="flex-grow pt-2">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-slate-400">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Architecture Diagram Text */}
          <div className="mt-20 p-12 rounded-xl bg-white/5 border border-white/10">
            <p className="text-center text-slate-400 mb-8 font-mono text-sm">
              ARCHITECTURE LAYER
            </p>
            <div className="text-center space-y-4">
              <div className="text-white font-semibold">Banks</div>
              <div className="text-blue-400">↓</div>
              <div className="text-white font-semibold">Etimaad API Layer</div>
              <div className="text-blue-400">↓</div>
              <div className="text-white font-semibold">Consent & Security</div>
              <div className="text-blue-400">↓</div>
              <div className="text-white font-semibold">Fintech / Merchants / Applications</div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ BOTTOM CTA ═══ */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-4xl font-light text-white mb-6">
            Build on a trusted financial data layer.
          </h2>
          <p className="text-lg text-slate-400 mb-10">
            Start integrating with Etimaad APIs today. Designed for security, consent and simplicity.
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
