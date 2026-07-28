import Link from 'next/link';
import { RevealOnScroll } from '@/components/ui/reveal-on-scroll';
import { COMPANY_WHATSAPP_LINK } from '@/lib/constants';
import { BotanicalSprig } from '@/components/ui/botanical-svg';

export function InquiryCTASection() {
  return (
    <section
      className="py-24 lg:py-36 bg-[#1a1208] relative overflow-hidden"
      aria-labelledby="inquiry-cta-heading"
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(#b8975a 1px, transparent 1px), linear-gradient(to right, #b8975a 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      {/* Gold bloom */}
      <div
        className="absolute top-0 right-0 w-96 h-96 opacity-10 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse at top right, #d4af71 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <RevealOnScroll>
          <div className="flex justify-center mb-6">
            <BotanicalSprig strokeColor="#b8975a" size={50} className="opacity-50" />
          </div>

          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-[#b8975a]/50" aria-hidden="true" />
            <span className="eyebrow text-[#b8975a]">Get Started</span>
            <div className="h-px w-12 bg-[#b8975a]/50" aria-hidden="true" />
          </div>

          <h2
            id="inquiry-cta-heading"
            className="font-serif text-[clamp(2rem,5vw,4rem)] font-semibold leading-tight text-[#faf7f2] mb-6 text-balance"
          >
            Ready to Create Your<br />
            <span className="text-[#b8975a]" style={{ fontStyle: 'italic' }}>
              Fragrance?
            </span>
          </h2>

          <p className="font-sans text-base leading-relaxed text-[#c4b89a] max-w-lg mx-auto mb-12">
            Whether you want to explore our existing collection, develop a custom scent, or launch your own private-label perfume brand — we are ready to begin.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-4">
            <Link
              href="/contact?type=Request+a+Sample"
              className="btn-gold"
            >
              Request a Sample
            </Link>
            <Link
              href="/contact?type=Get+a+Quote"
              className="btn-outline-gold border-[#faf7f2]/30 text-[#faf7f2] hover:bg-[#faf7f2]/10 hover:text-[#faf7f2]"
              style={{ borderColor: 'rgba(250,247,242,0.3)' }}
            >
              Get a Quote
            </Link>
            <a
              href={COMPANY_WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-6 py-3 bg-[#25D366]/15 border border-[#25D366]/40 text-[#25D366] text-xs font-semibold tracking-widest uppercase font-sans hover:bg-[#25D366]/25 transition-colors"
              aria-label="Contact us on WhatsApp"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
