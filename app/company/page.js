export const metadata = {
  title: 'Company — Etimaad',
  description: 'About Etimaad. Our team and mission.',
};

export default function CompanyPage() {
  const approach = [
    {
      title: 'Interoperability',
      description: 'Different financial institutions should be able to communicate through consistent interfaces.',
    },
    {
      title: 'Customer Control',
      description: 'Financial data should only move with meaningful authorization.',
    },
    {
      title: 'Security',
      description: 'Financial infrastructure must treat every connection as a security boundary.',
    },
    {
      title: 'Explainability',
      description: 'AI-driven risk decisions should provide understandable signals rather than unexplained scores.',
    },
  ];

  return (
    <div className="pt-20 min-h-screen bg-slate-950">
      {/* ═══ HERO SECTION ═══ */}
      <section className="py-32 bg-gradient-to-b from-slate-950 to-slate-900 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
            About Etimaad
          </p>
          <h1 className="text-5xl sm:text-6xl font-light tracking-tight text-white mb-6">
            Building the infrastructure for trusted open banking.
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Etimaad is an open-banking API layer designed to connect banks, fintechs, businesses and customers through secure, consent-driven financial data infrastructure.
          </p>
        </div>
      </section>

      {/* ═══ OUR APPROACH ═══ */}
      <section className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
              Principles
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white">
              Our Approach
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {approach.map((item, idx) => (
              <div
                key={idx}
                className="p-8 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/50 hover:from-blue-500/20 hover:to-blue-500/10 transition-all duration-300"
              >
                <h3 className="text-lg font-semibold text-white mb-4">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CONTACT SECTION ═══ */}
      <section id="contact" className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-8">
            Get in Touch
          </p>
          <h2 className="text-4xl sm:text-5xl font-light text-white mb-12">
            Contact Us
          </h2>

          <div className="space-y-6">
            <div>
              <p className="text-slate-400 text-sm uppercase tracking-widest mb-3">Phone</p>
              <a
                href="tel:+923432994277"
                className="text-2xl font-light text-blue-400 hover:text-blue-300 transition-colors"
              >
                +92 343 2994277
              </a>
            </div>
            <div>
              <p className="text-slate-400 text-sm uppercase tracking-widest mb-3">Email</p>
              <a
                href="mailto:shahamdeveops@gmail.com"
                className="text-2xl font-light text-blue-400 hover:text-blue-300 transition-colors"
              >
                shahamdeveops@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ PARTNER SECTION ═══ */}
      <section id="partner" className="py-24 bg-gradient-to-b from-slate-950 to-slate-900 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-8">
            Opportunities
          </p>
          <h2 className="text-4xl sm:text-5xl font-light text-white mb-6">
            Partner With Us
          </h2>
          <p className="text-lg text-slate-300 mb-10">
            If you're a bank, fintech, or platform interested in exploring open banking partnerships, we'd like to hear from you.
          </p>
          <a
            href="mailto:shahamdeveops@gmail.com?subject=Partnership Inquiry"
            className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Explore Partnerships →
          </a>
        </div>
      </section>

      {/* ═══ MISSION ═══ */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-3xl mx-auto text-center px-6">
          <p className="text-blue-400 text-xs uppercase tracking-[0.2em] font-medium mb-8">
            Mission
          </p>
          <h2 className="text-4xl font-light text-white mb-6">
            Open banking for everyone.
          </h2>
          <p className="text-lg text-slate-400">
            We believe financial data should be more accessible, more secure, and more under customer control. Etimaad is built to make that possible.
          </p>
        </div>
      </section>
    </div>
  );
}
