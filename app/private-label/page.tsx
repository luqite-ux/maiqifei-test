import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { InquiryForm } from '@/components/inquiry-form';
import { GoldDivider } from '@/components/ui/gold-divider';
import { RevealOnScroll } from '@/components/ui/reveal-on-scroll';
import { BotanicalSprig } from '@/components/ui/botanical-svg';
import { COMPANY_WHATSAPP_LINK } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Private Label Perfume',
  description:
    "Launch your own perfume brand with EVA'S TEMPT's private-label services — custom fragrance development, bottle design, packaging, and full production support for global B2B clients.",
};

const SERVICES = [
  {
    number: '01',
    title: 'Scent Selection & Development',
    description:
      "Begin with EVA'S TEMPT's existing collection as a reference point, or submit a detailed scent brief. Our production partners translate your direction into a development sample for evaluation and refinement.",
  },
  {
    number: '02',
    title: 'Bottle & Packaging Customization',
    description:
      'Choose from a curated selection of bottle forms and closure styles, or collaborate on a custom design. Packaging — cartons, sleeves, labels, and gift boxes — is tailored to your brand identity.',
  },
  {
    number: '03',
    title: 'Label & Brand Application',
    description:
      'Your brand name, logo, and label artwork are applied directly to the bottle and secondary packaging. The finished product carries your identity exclusively — no EVA\'S TEMPT branding on the final unit.',
  },
  {
    number: '04',
    title: 'Mass Production & Delivery',
    description:
      'Once samples are approved, production is scheduled according to your timeline. We coordinate filling, capping, labeling, boxing, and export from Guangzhou to your destination market.',
  },
];

const STEPS = [
  { step: '01', label: 'Share Requirements', detail: 'Brief, reference scents, brand positioning' },
  { step: '02', label: 'Select Fragrance', detail: 'From existing collection or custom direction' },
  { step: '03', label: 'Develop Samples', detail: 'Evaluate and refine until approved' },
  { step: '04', label: 'Confirm Packaging', detail: 'Bottle, label, carton, gift box' },
  { step: '05', label: 'Mass Production', detail: 'Quality-controlled batch manufacturing' },
  { step: '06', label: 'Global Delivery', detail: 'Export coordination to your market' },
];

export default function PrivateLabelPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        {/* Page hero */}
        <section
          className="relative pt-32 pb-20 lg:pb-28 bg-[#f2ede4] overflow-hidden"
          aria-labelledby="pl-heading"
        >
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
            className="absolute top-0 right-0 w-[50vw] h-full opacity-10 pointer-events-none"
            aria-hidden="true"
            style={{ background: 'radial-gradient(ellipse at top right, #b8975a 0%, transparent 70%)' }}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-10">
              <ol className="flex items-center gap-2 text-xs font-sans text-[#8a7d6b]">
                <li><Link href="/" className="hover:text-[#b8975a] transition-colors">Home</Link></li>
                <li aria-hidden="true"><span className="text-[#e0d5c4]">/</span></li>
                <li aria-current="page" className="text-[#1a1208]">Private Label</li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <RevealOnScroll>
                  <span className="eyebrow">For Brand Founders & Distributors</span>
                  <h1 id="pl-heading" className="section-heading mt-4 mb-6 text-balance">
                    Your Fragrance.<br />
                    <em className="text-[#b8975a]" style={{ fontStyle: 'italic' }}>Your Brand.</em>
                  </h1>
                  <p className="font-sans text-base leading-relaxed text-[#2d2010]/70 max-w-lg mb-8">
                    EVA&apos;S TEMPT provides end-to-end private-label perfume services for brands, importers, and retail chains seeking to launch or expand their own fragrance line. We handle the full supply chain — from scent development and bottle design to production and export.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link href="#inquiry-form" className="btn-gold">Start Your Project</Link>
                    <Link href="/products" className="btn-outline-gold">Browse Fragrances</Link>
                  </div>
                </RevealOnScroll>
              </div>

              <div className="relative hidden lg:flex items-center justify-center">
                <div
                  className="w-80 h-96 bg-gradient-to-b from-[#e8dfd0] to-[#d4c8b0] flex flex-col items-center justify-center shadow-2xl"
                  role="img"
                  aria-label="Private label perfume bottle illustration"
                  style={{ boxShadow: '0 40px 100px rgba(26,18,8,0.18)' }}
                >
                  <BotanicalSprig strokeColor="#b8975a" size={48} className="opacity-40 mb-4" />
                  <span className="font-serif text-3xl text-[#b8975a] italic">Your Brand</span>
                  <div className="mt-3 w-16 h-px bg-[#b8975a]/40" />
                  <span className="mt-3 text-[9px] font-semibold tracking-[0.2em] uppercase text-[#8a7d6b] font-sans">
                    Private Label by EVA&apos;S TEMPT
                  </span>
                </div>
                <div className="absolute -bottom-4 inset-x-8 h-8 blur-md opacity-20 bg-[#d4c8b0]" aria-hidden="true" />
              </div>
            </div>
          </div>
          <GoldDivider className="mt-20 opacity-40" />
        </section>

        {/* What is private label */}
        <section className="py-24 bg-[#faf7f2]" aria-labelledby="pl-what-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-5">
                <RevealOnScroll>
                  <span className="eyebrow">What is Private Label Perfume?</span>
                  <h2 id="pl-what-heading" className="section-heading mt-4 mb-6">
                    A Complete Fragrance Brand Under Your Name
                  </h2>
                </RevealOnScroll>
              </div>
              <div className="lg:col-span-7">
                <RevealOnScroll delay={100}>
                  <p className="font-sans text-base leading-relaxed text-[#8a7d6b] mb-6">
                    Private-label perfume means a finished fragrance product — fully formulated, filled, and packaged — carrying your brand&apos;s name and identity rather than the manufacturer&apos;s. You present the product to your market as your own.
                  </p>
                  <p className="font-sans text-base leading-relaxed text-[#8a7d6b] mb-6">
                    EVA&apos;S TEMPT bridges two paths: clients can select from our existing fragrance collection as a foundation and apply their own branding, or they can commission a fully custom scent direction from scratch. Both paths result in a product that is entirely yours.
                  </p>
                  <p className="font-sans text-base leading-relaxed text-[#8a7d6b]">
                    This service is designed for overseas fragrance brand founders, regional importers, retail chains, and corporate buyers seeking a differentiated product without operating their own production facility.
                  </p>
                </RevealOnScroll>
              </div>
            </div>
          </div>
        </section>

        {/* Four services */}
        <section className="py-24 bg-[#1a1208]" aria-labelledby="pl-services-heading">
          <div
            className="absolute w-full h-full opacity-[0.03] pointer-events-none inset-0"
            aria-hidden="true"
            style={{
              backgroundImage:
                'linear-gradient(#b8975a 1px, transparent 1px), linear-gradient(to right, #b8975a 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="text-center mb-16">
                <span className="eyebrow text-[#b8975a]">Our Services</span>
                <h2 id="pl-services-heading" className="section-heading-light mt-4">
                  Four Pillars of Private Label
                </h2>
              </div>
            </RevealOnScroll>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#b8975a]/15">
              {SERVICES.map((service, i) => (
                <RevealOnScroll key={service.number} delay={i * 80}>
                  <div className="bg-[#1a1208] p-10 flex flex-col gap-5 h-full">
                    <span className="font-serif text-5xl font-semibold text-[#b8975a]/25 leading-none">
                      {service.number}
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-[#faf7f2]">
                      {service.title}
                    </h3>
                    <p className="font-sans text-sm leading-relaxed text-[#c4b89a]">
                      {service.description}
                    </p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* Six-step process */}
        <section className="py-24 bg-[#f2ede4]" aria-labelledby="pl-process-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="text-center mb-16">
                <span className="eyebrow">How It Works</span>
                <h2 id="pl-process-heading" className="section-heading mt-4">
                  From Brief to Delivered Product
                </h2>
              </div>
            </RevealOnScroll>

            <div className="relative">
              {/* Connecting line */}
              <div
                className="absolute top-8 left-0 right-0 h-px bg-[#e0d5c4] hidden lg:block"
                aria-hidden="true"
              />
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
                {STEPS.map((step, i) => (
                  <RevealOnScroll key={step.step} delay={i * 70}>
                    <div className="flex flex-col items-center text-center">
                      <div className="relative z-10 w-16 h-16 rounded-full bg-[#faf7f2] border-2 border-[#b8975a]/40 flex items-center justify-center mb-4 group hover:border-[#b8975a] transition-colors">
                        <span className="font-serif text-lg font-semibold text-[#b8975a]">{step.step}</span>
                      </div>
                      <h3 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#1a1208] mb-1">
                        {step.label}
                      </h3>
                      <p className="font-sans text-[11px] text-[#8a7d6b] leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Who this is for */}
        <section className="py-24 bg-[#faf7f2]" aria-labelledby="pl-audience-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="text-center mb-14">
                <span className="eyebrow">Who This is For</span>
                <h2 id="pl-audience-heading" className="section-heading mt-4">
                  Built for B2B Fragrance Clients
                </h2>
              </div>
            </RevealOnScroll>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Brand Founders',
                  description: 'Entrepreneurs and founders launching a new fragrance brand who want a professionally produced, market-ready product without setting up their own manufacturing.',
                },
                {
                  title: 'Importers & Distributors',
                  description: 'Companies importing fragrance products for regional distribution who need a reliable, label-ready production partner in China.',
                },
                {
                  title: 'Retail Chains',
                  description: 'Retailers seeking exclusive in-house fragrance lines to differentiate their store offering and increase private-label revenue.',
                },
                {
                  title: 'Wholesale Buyers',
                  description: 'Buyers purchasing fragrance in volume for regional or domestic wholesale distribution, seeking consistent production quality.',
                },
                {
                  title: 'Corporate Gift Buyers',
                  description: 'Companies commissioning custom-branded perfume for corporate gifting programs, events, or hospitality partnerships.',
                },
                {
                  title: 'E-Commerce Brands',
                  description: 'Online fragrance brands seeking a D2C-ready product — distinctively packaged, reliably produced, and delivered to their fulfilment location.',
                },
              ].map((item, i) => (
                <RevealOnScroll key={item.title} delay={i * 60}>
                  <div className="p-8 border border-[#e0d5c4] bg-white hover:border-[#b8975a]/30 hover:shadow-md transition-all duration-300">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#b8975a]" aria-hidden="true" />
                      <h3 className="font-serif text-xl font-semibold text-[#1a1208]">{item.title}</h3>
                    </div>
                    <p className="font-sans text-sm leading-relaxed text-[#8a7d6b]">{item.description}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* Inquiry form */}
        <section id="inquiry-form" className="py-24 bg-[#1a1208]" aria-labelledby="pl-form-heading">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="text-center mb-12">
                <span className="eyebrow text-[#b8975a]">Start Your Project</span>
                <h2 id="pl-form-heading" className="section-heading-light mt-4 mb-4">
                  Tell Us About Your Brand
                </h2>
                <p className="font-sans text-sm leading-relaxed text-[#c4b89a] max-w-md mx-auto">
                  Describe your brand vision, target market, and fragrance preferences. Our team will follow up within two business days with a tailored proposal.
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={100}>
              <div className="flex justify-center gap-4 mb-10">
                <a
                  href={COMPANY_WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase font-sans text-[#25D366] border border-[#25D366]/40 px-5 py-2.5 hover:bg-[#25D366]/10 transition-colors"
                  aria-label="Contact us on WhatsApp"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>
              <InquiryForm defaultType="Private Label Project" variant="dark" />
            </RevealOnScroll>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
