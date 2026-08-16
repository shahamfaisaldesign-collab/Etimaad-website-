import VideoHero from './components/VideoHero';
import ProductAssemblyVideo from './components/ProductAssemblyVideo';

export default function Home() {
  return (
    <div className="w-full bg-slate-950">
      {/* ═══ HERO SECTION — Digital Payments Video ═══ */}
      <div className="pt-0">
        <VideoHero />
      </div>

      {/* ═══ PRODUCT ASSEMBLY VIDEO ═══ */}
      <ProductAssemblyVideo />

      {/* ═══ PLATFORM CAPABILITIES SECTION ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium">
              Core Platform Capabilities
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl font-light tracking-tight text-white">
              What Etimaad Delivers
            </h2>
            <p className="mt-6 text-lg text-slate-400 max-w-2xl mx-auto">
              Five foundational capabilities that power secure, intelligent financial connectivity.
            </p>
          </div>

          {/* Capability Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {/* Card 1: Open Banking APIs */}
            <a
              href="/platform/apis"
              className="group p-8 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 hover:from-blue-500/20 hover:to-blue-500/10 transition-all duration-300 flex flex-col"
            >
              <div className="mb-4 w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">
                Open Banking APIs
              </h3>
              <p className="text-sm text-slate-400 flex-grow mb-4">
                Connect financial institutions through one secure API layer.
              </p>
              <span className="text-sm text-blue-400 font-medium group-hover:text-blue-300 transition-colors">
                Explore →
              </span>
            </a>

            {/* Card 2: Consent & Privacy */}
            <a
              href="/platform/consent"
              className="group p-8 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 hover:from-blue-500/20 hover:to-blue-500/10 transition-all duration-300 flex flex-col"
            >
              <div className="mb-4 w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">
                Consent & Privacy
              </h3>
              <p className="text-sm text-slate-400 flex-grow mb-4">
                Give customers control over how their financial data is accessed.
              </p>
              <span className="text-sm text-blue-400 font-medium group-hover:text-blue-300 transition-colors">
                Explore →
              </span>
            </a>

            {/* Card 3: Security */}
            <a
              href="/platform/security"
              className="group p-8 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 hover:from-blue-500/20 hover:to-blue-500/10 transition-all duration-300 flex flex-col"
            >
              <div className="mb-4 w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m7.538-4a2.001 2.001 0 00-2.592.344l-.814.806a2 2 0 01-2.864 0l-.814-.806a2.001 2.001 0 00-2.592-.344m0 0A9.974 9.974 0 0012 2.25c4.478 0 8.268 2.943 9.542 7.9" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">
                Security
              </h3>
              <p className="text-sm text-slate-400 flex-grow mb-4">
                Banking-grade security for financial data and API connectivity.
              </p>
              <span className="text-sm text-blue-400 font-medium group-hover:text-blue-300 transition-colors">
                Explore →
              </span>
            </a>

            {/* Card 4: AI Intelligence */}
            <a
              href="/platform/intelligence"
              className="group p-8 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 hover:from-blue-500/20 hover:to-blue-500/10 transition-all duration-300 flex flex-col"
            >
              <div className="mb-4 w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">
                AI Intelligence
              </h3>
              <p className="text-sm text-slate-400 flex-grow mb-4">
                Turn financial data into explainable financial intelligence.
              </p>
              <span className="text-sm text-blue-400 font-medium group-hover:text-blue-300 transition-colors">
                Explore →
              </span>
            </a>

            {/* Card 5: Fraud & Risk */}
            <a
              href="/platform/risk"
              className="group p-8 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 hover:from-blue-500/20 hover:to-blue-500/10 transition-all duration-300 flex flex-col"
            >
              <div className="mb-4 w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4v2m0 4v2M6.228 6.228a9 9 0 010 12.728M4.118 4.118a12 12 0 010 16.97m16.97-16.97a12 12 0 010 16.97m-2.11-2.11a9 9 0 010-12.728" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">
                Fraud & Risk
              </h3>
              <p className="text-sm text-slate-400 flex-grow mb-4">
                Identify suspicious patterns and financial risk in real-time.
              </p>
              <span className="text-sm text-blue-400 font-medium group-hover:text-blue-300 transition-colors">
                Explore →
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ═══ STATS SECTION ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium">
              Open Banking, Built to Standard
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl font-light tracking-tight text-white">
              Engineered for Pakistan's Open Banking Framework
            </h2>
            <p className="mt-6 text-lg text-slate-400 max-w-2xl mx-auto">
              Etimaad is architected around the security, consent, and compliance
              frameworks banks, FinTechs, and regulators already trust — from
              FAPI-conformant APIs to SHAP-explainable AI.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-6 rounded-xl bg-white/5 border border-white/10">
              <p className="text-4xl font-bold text-blue-500">12 Mo.</p>
              <p className="text-slate-400 mt-2 text-sm">Pilot to Enterprise</p>
            </div>
            <div className="p-6 rounded-xl bg-white/5 border border-white/10">
              <p className="text-4xl font-bold text-blue-500">3</p>
              <p className="text-slate-400 mt-2 text-sm">Pilot Branch Clusters</p>
            </div>
            <div className="p-6 rounded-xl bg-white/5 border border-white/10">
              <p className="text-4xl font-bold text-blue-500">10</p>
              <p className="text-slate-400 mt-2 text-sm">Simulated ASPSP Banks</p>
            </div>
            <div className="p-6 rounded-xl bg-white/5 border border-white/10">
              <p className="text-4xl font-bold text-blue-500">6</p>
              <p className="text-slate-400 mt-2 text-sm">AI Agents in Production Loop</p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CTA SECTION ═══ */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-4xl font-light text-white mb-6">
            See Etimaad in action
          </h2>
          <p className="text-xl text-slate-400 mb-10">
            Book a 30-minute demo. Talk to our team. No pressure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.linkedin.com/company/etimaad-finanace/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-medium"
            >
              Schedule Demo
            </a>
            <a
              href="tel:+923432994277"
              className="px-8 py-3 border border-blue-600 text-blue-400 rounded-lg hover:bg-blue-600/10 transition-colors text-lg font-medium"
            >
              Contact Sales
            </a>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-6 justify-center text-sm">
            <div>
              <p className="text-slate-500 mb-1">Phone</p>
              <a href="tel:+923432994277" className="text-blue-400 hover:text-blue-300 font-medium">
                +92 343 2994277
              </a>
            </div>
            <div>
              <p className="text-slate-500 mb-1">Email</p>
              <a href="mailto:shahamdeveops@gmail.com" className="text-blue-400 hover:text-blue-300 font-medium">
                shahamdeveops@gmail.com
              </a>
            </div>
          </div>
          <p className="mt-8 text-slate-500 text-sm">
            Now onboarding pilot partners under Pakistan's Open Banking Framework.
          </p>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="py-12 bg-slate-900 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h3 className="text-white text-xl font-bold tracking-tight">
                Etimaad
              </h3>
              <p className="text-slate-500 text-sm mt-1">
                AI-Powered Open Banking Platform
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-slate-400">
              <a href="/platform/apis" className="hover:text-blue-400 transition-colors">Platform</a>
              <a href="/platform/security" className="hover:text-blue-400 transition-colors">Security</a>
              <a href="/developers" className="hover:text-blue-400 transition-colors">Developers</a>
              <a href="/how-it-works" className="hover:text-blue-400 transition-colors">How It Works</a>
              <a href="/company" className="hover:text-blue-400 transition-colors">Company</a>
              <a
                href="https://www.linkedin.com/company/etimaad-finanace/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <p className="text-slate-600 text-sm">
              © {new Date().getFullYear()} Etimaad. All rights reserved. Built for the SBP Open Banking Framework.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
