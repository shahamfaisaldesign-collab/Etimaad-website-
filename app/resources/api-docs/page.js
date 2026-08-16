export const metadata = {
  title: 'API Documentation — Etimaad',
  description: 'Complete API reference for Etimaad Open Banking APIs',
};

export default function ApiDocsPage() {
  return (
    <div className="pt-20 min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-light text-white mb-4">API Documentation</h1>
        <p className="text-lg text-slate-400 mb-12">
          Complete reference for Etimaad Open Banking APIs. Full documentation available in the developer portal.
        </p>

        <div className="bg-white/5 border border-white/10 rounded-xl p-8 mb-12">
          <h2 className="text-2xl font-semibold text-white mb-6">Core Endpoints</h2>
          <div className="space-y-4">
            <div className="font-mono text-sm">
              <p className="text-green-400 mb-2">GET /accounts</p>
              <p className="text-slate-400">Retrieve list of authorized accounts</p>
            </div>
            <div className="font-mono text-sm">
              <p className="text-green-400 mb-2">GET /accounts/{'{id}'}/balance</p>
              <p className="text-slate-400">Get account balance and details</p>
            </div>
            <div className="font-mono text-sm">
              <p className="text-green-400 mb-2">GET /transactions</p>
              <p className="text-slate-400">Retrieve transaction history with filters</p>
            </div>
            <div className="font-mono text-sm">
              <p className="text-green-400 mb-2">POST /consents</p>
              <p className="text-slate-400">Create consent request for data access</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-slate-400 mb-6">For complete API documentation, authentication details, and code examples:</p>
          <a
            href="/developers"
            className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Go to Developer Portal →
          </a>
        </div>
      </div>
    </div>
  );
}
