import './globals.css';
import Navigation from './components/Navigation';

export const metadata = {
  title: 'Etimaad — AI-Powered Open Banking Platform',
  description:
    'Etimaad is an AI-powered open banking platform built to the State Bank of Pakistan Open Banking Framework — FAPI-conformant APIs, explainable AI insights, and privacy-first consent management for banks and FinTechs.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://rsms.me/inter/inter.css" rel="stylesheet" />
      </head>
      <body className="bg-slate-950 text-white">
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  );
}
