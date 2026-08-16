'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const platformItems = [
    { label: 'Open Banking APIs', href: '/platform/apis' },
    { label: 'Consent & Privacy', href: '/platform/consent' },
    { label: 'Security', href: '/platform/security' },
    { label: 'AI Intelligence', href: '/platform/intelligence' },
    { label: 'Fraud & Risk', href: '/platform/risk' },
  ];

  const solutionsItems = [
    { label: 'For Banks', href: '/solutions/banks' },
    { label: 'For Fintechs', href: '/solutions/fintechs' },
    { label: 'For Merchants', href: '/solutions/merchants' },
    { label: 'For Customers', href: '/solutions/customers' },
  ];

  const resourcesItems = [
    { label: 'How It Works', href: '/how-it-works' },
    { label: 'API Documentation', href: '/resources/api-docs' },
    { label: 'Security Architecture', href: '/resources/security-arch' },
    { label: 'Use Cases', href: '/resources/use-cases' },
  ];

  const companyItems = [
    { label: 'About Etimaad', href: '/company' },
    { label: 'Contact', href: '/company#contact' },
    { label: 'Partner With Us', href: '/company#partner' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-white hover:text-blue-400 transition-colors">
          Etimaad
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {/* Platform Dropdown */}
          <div className="relative group">
            <button className="text-slate-300 hover:text-white transition-colors py-2">
              Platform
            </button>
            <div className="absolute left-0 mt-0 w-56 bg-slate-900 border border-white/10 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
              {platformItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-4 py-2 text-sm text-slate-300 hover:text-blue-400 hover:bg-white/5 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Solutions Dropdown */}
          <div className="relative group">
            <button className="text-slate-300 hover:text-white transition-colors py-2">
              Solutions
            </button>
            <div className="absolute left-0 mt-0 w-48 bg-slate-900 border border-white/10 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
              {solutionsItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-4 py-2 text-sm text-slate-300 hover:text-blue-400 hover:bg-white/5 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Direct Links */}
          <Link href="/developers" className="text-slate-300 hover:text-white transition-colors">
            Developers
          </Link>

          {/* Resources Dropdown */}
          <div className="relative group">
            <button className="text-slate-300 hover:text-white transition-colors py-2">
              Resources
            </button>
            <div className="absolute left-0 mt-0 w-56 bg-slate-900 border border-white/10 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
              {resourcesItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-4 py-2 text-sm text-slate-300 hover:text-blue-400 hover:bg-white/5 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Company Dropdown */}
          <div className="relative group">
            <button className="text-slate-300 hover:text-white transition-colors py-2">
              Company
            </button>
            <div className="absolute left-0 mt-0 w-48 bg-slate-900 border border-white/10 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
              {companyItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-4 py-2 text-sm text-slate-300 hover:text-blue-400 hover:bg-white/5 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <a
            href="tel:+923432994277"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            Build with Etimaad
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-white p-2"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="absolute top-full left-0 right-0 bg-slate-900 border-b border-white/5 md:hidden">
            <div className="px-6 py-4 space-y-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-blue-400 font-medium mb-2">Platform</p>
                {platformItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block text-sm text-slate-300 py-2 hover:text-blue-400"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-blue-400 font-medium mb-2">Solutions</p>
                {solutionsItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block text-sm text-slate-300 py-2 hover:text-blue-400"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Link
                href="/developers"
                className="block text-sm text-slate-300 py-2 hover:text-blue-400"
                onClick={() => setMobileOpen(false)}
              >
                Developers
              </Link>
              <div>
                <p className="text-xs uppercase tracking-widest text-blue-400 font-medium mb-2">Resources</p>
                {resourcesItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block text-sm text-slate-300 py-2 hover:text-blue-400"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-blue-400 font-medium mb-2">Company</p>
                {companyItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block text-sm text-slate-300 py-2 hover:text-blue-400"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
