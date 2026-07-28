import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { GoldDivider } from '@/components/ui/gold-divider';
import { RevealOnScroll } from '@/components/ui/reveal-on-scroll';
import { BotanicalSprig } from '@/components/ui/botanical-svg';
import { InquiryCTASection } from '@/components/home/inquiry-cta-section';
import { COMPANY_NAME, COMPANY_ADDRESS } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    "About EVA'S TEMPT and Guangzhou Maiqifei Cross Border Supply Chain Co., Ltd. — supply-chain-driven private-label perfume development and B2B fragrance production based in Baiyun District, Guangzhou, China.",
};

const CAPABILITIES = [
  {
    title: 'Fragrance Development',
    description:
      'From reference-inspired scent development to wholly original formula creation, we translate brand briefs into market-ready fragrance products.',
  },
  {
    title: 'Packaging Design',
    description:
      'Bottle selection, custom silhouette design, label application, carton and gift-box coordination — all packaging components handled under one project.',
  },
  {
    title: 'Private Label Production',
    description:
      'End-to-end private-label execution: filling, assembly, branding application, and export logistics managed from Guangzhou.',
  },
  {
    title: 'OEM / ODM Manufacturing',
    description:
      'OEM production to client specifications and ODM adaptation of existing formulation and packaging structures for faster market entry.',
  },
  {
    title: 'B2B Wholesale Distribution Support',
    description:
      'Serving importers, distributors, and retail chains with consistent production quality and reliable supply-chain coordination.',
  },
  {
    title: 'Cross-Border Supply Chain',
    description:
      'Based in Guangzhou — one of China\'s primary export hubs — with established logistics for personal care and fragrance products.',
  },
];

const WHAT_WE_OFFER = [
  {
    label: 'Perfume',
    detail: "14 signature fragrances across Floral, Woody, Leather, Aquatic, and Spicy families — each available for private-label adaptation or B2B wholesale.",
  },
  {
    label: 'Private Label Services',
    detail: "Full private-label execution from scent selection through branded production — helping clients launch their own fragrance line without operating manufacturing.",
  },
  {
    label: 'OEM / ODM Production',
    detail: "Custom fragrance development and design manufacturing for brands with specific product briefs or those seeking faster market entry through adapted formulas.",
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        {/* Hero */}
        <section
          className="relative pt-32 pb-20 bg-[#f2ede4] overflow-hidden"
          aria-labelledby="about-heading"
        >
          <div
            className="absolute top-0 right-0 w-[40vw] h-full opacity-[0.07] pointer-events-none"
            aria-hidden="true"
            style={{ background: 'radial-gradient(ellipse at top right, #b8975a 0%, transparent 65%)' }}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-10">
              <ol className="flex items-center gap-2 text-xs font-sans text-[#8a7d6b]">
                <li><Link href="/" className="hover:text-[#b8975a] transition-colors">Home</Link></li>
                <li aria-hidden="true"><span className="text-[#e0d5c4]">/</span></li>
                <li aria-current="page" className="text-[#1a1208]">About</li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <RevealOnScroll>
                <span className="eyebrow">About EVA&apos;S TEMPT</span>
                <h1 id="about-heading" className="section-heading mt-4 mb-6 text-balance">
                  Supply-Chain Precision.<br />
                  <em className="text-[#b8975a]" style={{ fontStyle: 'italic' }}>Fragrance Expertise.</em>
                </h1>
                <p className="font-sans text-base leading-relaxed text-[#2d2010]/70">
                  EVA&apos;S TEMPT is operated by {COMPANY_NAME}, based in Baiyun District, Guangzhou, China. We are a supply-chain-driven company specializing in the development and production of fine fragrance, with an active catalog of perfume and the capability to produce personal care and skincare through our manufacturing partner network.
                </p>
              </RevealOnScroll>

              <RevealOnScroll delay={100}>
                <div className="relative flex items-center justify-center py-12">
                  <div
                    className="w-64 h-80 bg-gradient-to-b from-[#e8dfd0] to-[#d4c8b0] flex flex-col items-center justify-center shadow-2xl"
                    role="img"
                    aria-label="EVA'S TEMPT brand mark"
                    style={{ boxShadow: '0 30px 80px rgba(26,18,8,0.14)' }}
                  >
                    <BotanicalSprig strokeColor="#b8975a" size={44} className="opacity-30 mb-5" />
                    <span className="font-serif text-4xl text-[#b8975a] italic leading-none">Eva</span>
                    <div className="mt-3 w-12 h-px bg-[#b8975a]/40" />
                    <span className="mt-3 text-[9px] font-semibold tracking-[0.2em] uppercase text-[#8a7d6b] font-sans">
                      EVA&apos;S TEMPT
                    </span>
                  </div>
                  <div className="absolute -bottom-2 inset-x-8 h-6 blur-sm opacity-20 bg-[#d4c8b0]" aria-hidden="true" />
                </div>
              </RevealOnScroll>
            </div>
          </div>
          <GoldDivider className="mt-16 opacity-40" />
        </section>

        {/* Who we are */}
        <section className="py-24 bg-[#faf7f2]" aria-labelledby="about-who-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              <div className="lg:col-span-4">
                <RevealOnScroll>
                  <span className="eyebrow">The Company</span>
                  <h2 id="about-who-heading" className="section-heading mt-4">
                    Who We Are
                  </h2>
                </RevealOnScroll>
              </div>
              <div className="lg:col-span-8">
                <RevealOnScroll delay={100}>
                  <div className="space-y-5 font-sans text-base leading-relaxed text-[#8a7d6b]">
                    <p>
                      EVA&apos;S TEMPT is the fragrance brand and B2B services platform of {COMPANY_NAME}. We operate from {COMPANY_ADDRESS}, within close proximity to Guangzhou&apos;s established cosmetics and fragrance manufacturing ecosystem.
                    </p>
                    <p>
                      Our core strength is private-label perfume development and production. We connect B2B clients — brand founders, importers, distributors, and retail chains — with the manufacturing infrastructure needed to bring their own fragrance products to market, without establishing their own production operations.
                    </p>
                    <p>
                      Our manufacturing partner network includes experienced perfume producers and certified personal-care factories. This network supports our capability across fragrance creation, packaging design, and large-scale manufacturing for B2B wholesale and retail distribution clients.
                    </p>
                    <p>
                      The current public-facing catalog focuses on perfume. EVA&apos;S TEMPT&apos;s 14-fragrance collection spans the principal fragrance families and serves as both a direct product offering and a reference library for clients developing their own scent direction.
                    </p>
                  </div>
                </RevealOnScroll>
              </div>
            </div>
          </div>
        </section>

        {/* What we offer */}
        <section className="py-24 bg-[#f2ede4]" aria-labelledby="about-offer-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="text-center mb-14">
                <span className="eyebrow">Our Offering</span>
                <h2 id="about-offer-heading" className="section-heading mt-4">
                  Products &amp; Services
                </h2>
              </div>
            </RevealOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WHAT_WE_OFFER.map((item, i) => (
                <RevealOnScroll key={item.label} delay={i * 80}>
                  <div className="p-8 bg-white border border-[#e0d5c4] h-full">
                    <div className="w-8 h-px bg-[#b8975a] mb-5" aria-hidden="true" />
                    <h3 className="font-serif text-xl font-semibold text-[#1a1208] mb-3">{item.label}</h3>
                    <p className="font-sans text-sm leading-relaxed text-[#8a7d6b]">{item.detail}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="py-24 bg-[#faf7f2]" aria-labelledby="about-capabilities-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-14">
                <div className="lg:col-span-5">
                  <span className="eyebrow">What We Do</span>
                  <h2 id="about-capabilities-heading" className="section-heading mt-4">
                    Our Capabilities
                  </h2>
                </div>
                <div className="lg:col-span-7 flex items-end">
                  <p className="font-sans text-base leading-relaxed text-[#8a7d6b]">
                    From fragrance development through to packaged, export-ready product — our services span the full private-label and OEM/ODM production chain for B2B fragrance clients worldwide.
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CAPABILITIES.map((item, i) => (
                <RevealOnScroll key={item.title} delay={i * 60}>
                  <div className="flex gap-4 p-7 border border-[#e0d5c4] bg-white hover:border-[#b8975a]/30 transition-colors">
                    <div className="flex-shrink-0 mt-1">
                      <span className="block w-1.5 h-1.5 rounded-full bg-[#b8975a]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#1a1208] mb-2">{item.title}</h3>
                      <p className="font-sans text-sm leading-relaxed text-[#8a7d6b]">{item.description}</p>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* Location block */}
        <section className="py-16 bg-[#1a1208]" aria-label="Company location">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
              <RevealOnScroll>
                <div>
                  <span className="eyebrow text-[#b8975a] block mb-2">Our Location</span>
                  <p className="font-serif text-2xl font-semibold text-[#faf7f2]">
                    {COMPANY_ADDRESS}
                  </p>
                  <p className="font-sans text-sm text-[#8a7d6b] mt-2">
                    {COMPANY_NAME}
                  </p>
                </div>
              </RevealOnScroll>
              <RevealOnScroll delay={100}>
                <Link href="/contact" className="btn-gold flex-shrink-0">
                  Get in Touch
                </Link>
              </RevealOnScroll>
            </div>
          </div>
        </section>

        <InquiryCTASection />
      </main>
      <SiteFooter />
    </>
  );
}
