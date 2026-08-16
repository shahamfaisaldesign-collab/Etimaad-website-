export const metadata = {
  title: 'Use Cases — Etimaad',
  description: 'Real-world use cases and applications of Etimaad',
};

export default function UseCasesPage() {
  const useCases = [
    {
      title: 'Personal Finance Management',
      description: 'Fintech apps help customers track spending, set budgets, and get personalized financial insights with access to transaction history.',
    },
    {
      title: 'Credit & Lending Assessment',
      description: 'Lenders use authorized transaction data to assess creditworthiness and make faster, more accurate lending decisions.',
    },
    {
      title: 'Payment Reconciliation',
      description: 'Merchants reconcile incoming payments with business systems automatically using real-time payment information.',
    },
    {
      title: 'Tax & Accounting',
      description: 'Accountants and tax software access transaction data to simplify tax filing and financial reporting.',
    },
    {
      title: 'Expense Management',
      description: 'Corporate platforms integrate employee financial data for better expense tracking and financial management.',
    },
  ];

  return (
    <div className="pt-20 min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-light text-white mb-4">Use Cases</h1>
        <p className="text-lg text-slate-400 mb-12">
          Etimaad powers diverse financial applications by providing secure, consent-driven access to financial data.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {useCases.map((useCase, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 transition-all"
            >
              <h3 className="text-lg font-semibold text-white mb-3">
                {useCase.title}
              </h3>
              <p className="text-sm text-slate-400">
                {useCase.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-slate-400 mb-6">Learn how to build with Etimaad across different use cases.</p>
          <a
            href="/developers"
            className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Start Building →
          </a>
        </div>
      </div>
    </div>
  );
}
