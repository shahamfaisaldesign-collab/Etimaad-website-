export const metadata = {
  title: 'Security — Etimaad',
  description: 'Banking-grade security for financial data and API connectivity',
};

export default function SecurityPage() {
  const securityLayers = [
    {
      title: 'Authentication',
      description: 'Verify the identity of users and connected applications.',
    },
    {
      title: 'Authorization',
      description: 'Control exactly what each application is permitted to access.',
    },
    {
      title: 'Role-Based Access Control',
      description: 'Separate permissions between customers, partners, administrators and financial institutions.',
    },
    {
      title: 'Secure Sessions',
      description: 'Protect authenticated sessions using secure server-side mechanisms.',
    },
    {
      title: 'Rate Limiting',
      description: 'Reduce abuse and prevent excessive API requests.',
    },
    {
      title: 'Circuit Breakers',
      description: 'Isolate failing services and reduce cascading failures.',
    },
    {
      title: 'Audit Logging',
      description: 'Maintain a traceable record of important actions and system events.',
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
            Security built into every transaction.
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Financial data requires more than an API connection. Etimaad combines authentication, authorization, access controls, monitoring and auditability into a single open-banking infrastructure layer.
          </p>
        </div>
      </section>

      {/* ═══ SECURITY ARCHITECTURE ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Architecture
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white mb-6">
              Security Architecture
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Multiple layers of protection at every point of interaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-6">
            {securityLayers.map((layer, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 hover:from-blue-500/20 hover:to-blue-500/10 transition-all duration-300 flex flex-col"
              >
                <div className="mb-4 w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 text-xs font-semibold">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <h3 className="text-base font-semibold text-white mb-2">
                  {layer.title}
                </h3>
                <p className="text-xs text-slate-400 flex-grow">
                  {layer.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SECURITY PRINCIPLE ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-8">
            Core Principle
          </p>
          <h2 className="text-5xl sm:text-6xl font-light text-white mb-12">
            Every request should have a reason, a permission and a trace.
          </h2>

          {/* Request Flow Visualization */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-12">
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
                <div className="text-center flex-1">
                  <div className="w-20 h-20 mx-auto rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <p className="text-white font-semibold">Authentication</p>
                  <p className="text-slate-400 text-sm mt-2">Verify identity</p>
                </div>

                <div className="text-blue-400/50 text-2xl hidden md:block">→</div>

                <div className="text-center flex-1">
                  <div className="w-20 h-20 mx-auto rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m0 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-white font-semibold">Authorization</p>
                  <p className="text-slate-400 text-sm mt-2">Verify permission</p>
                </div>

                <div className="text-blue-400/50 text-2xl hidden md:block">→</div>

                <div className="text-center flex-1">
                  <div className="w-20 h-20 mx-auto rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <p className="text-white font-semibold">Audit Logging</p>
                  <p className="text-slate-400 text-sm mt-2">Create trace</p>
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
            Explore the Etimaad security architecture.
          </h2>
          <p className="text-lg text-slate-400 mb-10">
            Deep dive into authentication flows, encryption standards and audit logging.
          </p>
          <a
            href="/resources/security-arch"
            className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            View Security Architecture →
          </a>
        </div>
      </section>
    </div>
  );
}
