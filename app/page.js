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
