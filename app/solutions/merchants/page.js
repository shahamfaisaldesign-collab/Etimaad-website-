export const metadata = {
  title: 'For Merchants — Etimaad',
  description: 'Secure payment connectivity and financial data integration',
};

export default function MerchantsPage() {
  const useCases = [
    {
      title: 'Payment Reconciliation',
      description: 'Connect payment information with internal business systems.',
    },
    {
      title: 'Cash-Flow Visibility',
      description: 'Understand incoming and outgoing financial activity.',
    },
    {
      title: 'Transaction Monitoring',
      description: 'Identify unusual payment behavior.',
    },
    {
      title: 'Customer Verification',
      description: 'Support account and payment verification workflows.',
    },
    {
      title: 'Financial Analytics',
      description: 'Turn fragmented transaction information into useful business intelligence.',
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
            Financial intelligence for every business transaction.
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Etimaad helps merchants connect financial data with business workflows while keeping customers in control of their information.
          </p>
        </div>
      </section>

      {/* ═══ USE CASES ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Capabilities
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white mb-6">
              Use Cases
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

      {/* ═══ BOTTOM CTA ═══ */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-950 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-4xl font-light text-white mb-6">
            Connect financial data to your business operations.
          </h2>
          <p className="text-lg text-slate-400 mb-10">
            Securely integrate financial information into your systems with customer consent.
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
