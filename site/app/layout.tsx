import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import SiteHeader from '../components/SiteHeader';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pantry Notes',
  description: 'Everyday recipes with short ingredient lists and simple methods.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const cpKey = process.env.NEXT_PUBLIC_CP_KEY;

  return (
    <html lang="en">
      <head>
        {cpKey ? (
          <script
            src="https://continuousproduct.com/cp.js"
            data-key={cpKey}
            data-feedback="on"
            async
          />
        ) : null}
      </head>
      <body>
        <div className="app">
          <SiteHeader />
          <main>{children}</main>
          <footer className="site-footer">
            Pantry Notes is a small recipe collection. Cook with what you have.
          </footer>
        </div>
      </body>
    </html>
  );
}
