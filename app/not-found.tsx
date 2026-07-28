import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { BotanicalSprig } from '@/components/ui/botanical-svg';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found.',
};

const QUICK_LINKS = [
  { label: 'Perfume Collection', href: '/products' },
  { label: 'Private Label Services', href: '/private-label' },
  { label: 'OEM & ODM', href: '/oem-odm' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main
        id="main-content"
        className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center bg-[#faf7f2] relative overflow-hidden"
      >
        {/* Background layers */}
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage:
              'linear-gradient(#1a1208 1px, transparent 1px), linear-gradient(to right, #1a1208 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] opacity-[0.06] pointer-events-none"
          aria-hidden="true"
          style={{ background: 'radial-gradient(ellipse at bottom, #b8975a 0%, transparent 70%)' }}
        />

        <div className="relative z-10 text-center max-w-lg px-6 py-20">
          {/* Botanical */}
          <BotanicalSprig strokeColor="#b8975a" size={52} className="opacity-30 mx-auto mb-8" />

          {/* 404 */}
          <span className="font-serif text-[8rem] sm:text-[10rem] font-semibold leading-none text-[#b8975a]/15 select-none block -mb-4">
            404
          </span>

          {/* Divider line */}
          <div className="flex items-center justify-center gap-4 my-6">
            <div className="h-px w-10 bg-[#b8975a]/40" aria-hidden="true" />
            <span className="font-sans text-xs font-semibold tracking-widest uppercase text-[#b8975a]">
              Page Not Found
            </span>
            <div className="h-px w-10 bg-[#b8975a]/40" aria-hidden="true" />
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1a1208] mb-4 text-balance">
            This Page Has Departed
          </h1>
          <p className="font-sans text-base leading-relaxed text-[#8a7d6b] mb-10">
            The page you are looking for may have been moved, renamed, or no longer exists. Please use the navigation below to find what you need.
          </p>

          {/* Primary CTA */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Link href="/" className="btn-gold">
              Return to Home
            </Link>
            <Link href="/contact" className="btn-outline-gold">
              Contact Us
            </Link>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-sans text-xs font-semibold tracking-widest uppercase text-[#8a7d6b] mb-5">
              Quick Navigation
            </p>
            <nav aria-label="Helpful links from 404 page">
              <ul className="flex flex-wrap justify-center gap-3">
                {QUICK_LINKS.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="px-4 py-2 border border-[#e0d5c4] text-xs font-sans text-[#8a7d6b] hover:border-[#b8975a]/50 hover:text-[#b8975a] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
