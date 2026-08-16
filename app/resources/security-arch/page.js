export const metadata = {
  title: 'Security Architecture — Etimaad',
  description: 'Deep dive into Etimaad security architecture and principles',
};

export default function SecurityArchPage() {
  return (
    <div className="pt-20 min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-light text-white mb-4">Security Architecture</h1>
        <p className="text-lg text-slate-400 mb-12">
          Etimaad security is built on layers of authentication, authorization, encryption, and audit logging. Every API request is verified, authorized, and logged.
        </p>

        <div className="bg-white/5 border border-white/10 rounded-xl p-8 mb-12">
          <h2 className="text-2xl font-semibold text-white mb-6">Core Security Layers</h2>
          <div className="space-y-4">
            <div>
              <p className="text-white font-semibold mb-2">Authentication</p>
              <p className="text-slate-400 text-sm">Verify identity using OAuth 2.0, OpenID Connect</p>
            </div>
            <div>
              <p className="text-white font-semibold mb-2">Authorization</p>
              <p className="text-slate-400 text-sm">Role-based access control (RBAC) with scoped permissions</p>
            </div>
            <div>
              <p className="text-white font-semibold mb-2">Encryption</p>
              <p className="text-slate-400 text-sm">TLS 1.3 for transport, AES-256 for data at rest</p>
            </div>
            <div>
              <p className="text-white font-semibold mb-2">Audit Logging</p>
              <p className="text-slate-400 text-sm">Complete request logs for compliance and monitoring</p>
            </div>
          </div>
        </div>

        <a
          href="/platform/security"
          className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Back to Security Overview →
        </a>
      </div>
    </div>
  );
}
