export const metadata = {
  title: 'Developers — Etimaad',
  description: 'Build with Etimaad. API documentation, SDK, and developer portal.',
};

export default function DevelopersPage() {
  const steps = [
    { number: '01', title: 'Create an application', desc: 'Register your application and receive your credentials.' },
    { number: '02', title: 'Request consent', desc: 'Request the specific financial data your application needs.' },
    { number: '03', title: 'Authenticate', desc: 'Complete the required authorization flow.' },
    { number: '04', title: 'Access data', desc: 'Retrieve authorized financial information through the API.' },
    { number: '05', title: 'Build your experience', desc: 'Use the data inside your application.' },
  ];

  const endpoints = [
    'GET /accounts',
    'GET /accounts/{id}/balance',
    'GET /transactions',
    'POST /consents',
    'GET /consents/{id}',
    'POST /payments',
  ];

  const resources = [
    'API Documentation',
    'Authentication',
    'Consent Flow',
    'Webhooks',
    'Error Handling',
    'Sandbox',
    'API Status',
    'SDKs',
    'Code Examples',
  ];

  return (
    <div className="pt-20 min-h-screen bg-slate-950">
      {/* ═══ HERO SECTION ═══ */}
      <section className="py-32 bg-gradient-to-b from-slate-950 to-slate-900 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
            For Developers
          </p>
          <h1 className="text-5xl sm:text-6xl font-light tracking-tight text-white mb-6">
            Build on the Etimaad API layer.
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Connect financial applications through standardized APIs designed around consent, security and interoperability.
          </p>
        </div>
      </section>

      {/* ═══ QUICK START ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Getting Started
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white">
              Quick Start
            </h2>
          </div>

          <div className="space-y-6">
            {steps.map((step, idx) => (
              <div key={idx} className="flex gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-500/20 border border-blue-500/50">
                    <span className="text-blue-400 font-semibold">{step.number}</span>
                  </div>
                </div>
                <div className="flex-grow pt-2">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-slate-400">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ API EXPLORER ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Endpoints
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white mb-6">
              API Explorer
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Core endpoints for accessing financial data and managing consent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {endpoints.map((endpoint, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 hover:from-blue-500/20 hover:to-blue-500/10 transition-all duration-300 cursor-pointer"
              >
                <p className="font-mono text-sm text-blue-400 mb-4">
                  {endpoint}
                </p>
                <p className="text-sm text-slate-400">
                  View details and examples
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DEVELOPER RESOURCES ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Support
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white">
              Developer Resources
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, idx) => (
              <a
                key={idx}
                href="/resources/api-docs"
                className="p-6 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 hover:from-blue-500/20 hover:to-blue-500/10 transition-all duration-300 flex items-center justify-between group"
              >
                <span className="text-white font-medium group-hover:text-blue-300 transition-colors">
                  {resource}
                </span>
                <span className="text-blue-400 group-hover:translate-x-1 transition-transform">→</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ BOTTOM CTA ═══ */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-4xl font-light text-white mb-6">
            Ready to build?
          </h2>
          <p className="text-lg text-slate-400 mb-10">
            Access the Etimaad sandbox, API documentation and code examples.
          </p>
          <a
            href="/resources/api-docs"
            className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            View API Documentation →
          </a>
        </div>
      </section>
    </div>
  );
}
