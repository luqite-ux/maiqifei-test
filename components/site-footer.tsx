import Link from 'next/link';
import { COMPANY_NAME, COMPANY_ADDRESS, COMPANY_EMAIL, COMPANY_WHATSAPP, COMPANY_WHATSAPP_LINK } from '@/lib/constants';
import { GoldDivider } from '@/components/ui/gold-divider';
import { BotanicalSprig } from '@/components/ui/botanical-svg';

const FOOTER_LINKS = {
  Perfume: [
    { label: 'View All Perfumes', href: '/products' },
    { label: "Women's Perfume", href: '/products?gender=Women' },
    { label: "Men's Perfume", href: '/products?gender=Men' },
    { label: 'Unisex Perfume', href: '/products?gender=Unisex' },
    { label: 'Floral', href: '/products?family=Floral' },
    { label: 'Woody', href: '/products?family=Woody' },
  ],
  Services: [
    { label: 'Private Label', href: '/private-label' },
    { label: 'OEM & ODM', href: '/oem-odm' },
    { label: 'Fragrance Development', href: '/oem-odm#fragrance' },
    { label: 'Packaging Design', href: '/oem-odm#packaging' },
    { label: 'Mass Production', href: '/oem-odm#production' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'News', href: '/news' },
  ],
  Connect: [
    { label: 'Contact', href: '/contact' },
    { label: 'Get a Quote', href: '/contact?type=Get+a+Quote' },
    { label: 'Request a Sample', href: '/contact?type=Request+a+Sample' },
    { label: 'Start Your Project', href: '/contact?type=Private+Label+Project' },
  ],
};

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0f0a04] text-[#faf7f2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Upper footer */}
        <div className="pt-16 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <div className="flex items-start gap-4">
              <div>
                <div className="flex flex-col items-start mb-4">
                  <span
                    className="font-serif text-3xl leading-none tracking-tight text-[#b8975a]"
                    style={{ fontStyle: 'italic', fontWeight: 600 }}
                  >
                    Eva
                  </span>
                  <span className="text-[9px] font-semibold tracking-[0.22em] uppercase font-sans text-[#faf7f2] leading-none mt-1">
                    EVA&apos;S TEMPT
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#c4b89a] max-w-xs font-sans">
                  Private-label perfume development, OEM/ODM production, and supply-chain services for fragrance brands worldwide.
                </p>
              </div>
              <BotanicalSprig
                className="opacity-20 flex-shrink-0 hidden sm:block"
                strokeColor="#b8975a"
                size={60}
              />
            </div>

            <div className="mt-8 space-y-3">
              <div className="flex items-start gap-3">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-shrink-0" aria-hidden="true">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#b8975a" />
                </svg>
                <span className="text-xs text-[#8a7d6b] leading-relaxed font-sans">{COMPANY_ADDRESS}</span>
              </div>
              <div className="flex items-center gap-3">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="#b8975a" />
                </svg>
                <a
                  href={`mailto:${COMPANY_EMAIL}`}
                  className="text-xs text-[#8a7d6b] hover:text-[#b8975a] transition-colors font-sans"
                >
                  {COMPANY_EMAIL}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#b8975a" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <a
                  href={COMPANY_WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#8a7d6b] hover:text-[#b8975a] transition-colors font-sans"
                >
                  {COMPANY_WHATSAPP}
                </a>
              </div>
            </div>
          </div>

          {/* Navigation columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {Object.entries(FOOTER_LINKS).map(([category, links]) => (
              <div key={category}>
                <h3 className="text-xs font-semibold tracking-widest uppercase text-[#b8975a] mb-5 font-sans">
                  {category}
                </h3>
                <ul className="space-y-3">
                  {links.map(({ label, href }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="text-xs text-[#8a7d6b] hover:text-[#faf7f2] transition-colors font-sans leading-relaxed"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <GoldDivider className="opacity-20" />

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-[#8a7d6b] font-sans text-center sm:text-left">
            &copy; {year} {COMPANY_NAME}. All rights reserved.
          </p>
          <p className="text-[11px] text-[#8a7d6b] font-sans text-center sm:text-right">
            Luxury Fragrance · Private Label · OEM / ODM
          </p>
        </div>
      </div>
    </footer>
  );
}
