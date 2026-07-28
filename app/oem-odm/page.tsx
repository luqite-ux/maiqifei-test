import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { InquiryForm } from '@/components/inquiry-form';
import { GoldDivider } from '@/components/ui/gold-divider';
import { RevealOnScroll } from '@/components/ui/reveal-on-scroll';
import { COMPANY_WHATSAPP_LINK } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'OEM & ODM Perfume Production',
  description:
    "OEM and ODM perfume production services by EVA'S TEMPT — custom fragrance development, original design manufacturing, and full-scale production for global brands and distributors.",
};

const SERVICES = [
  {
    id: 'fragrance',
    badge: 'OEM / ODM',
    title: 'Fragrance Development',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 4 C12 4 9 8 9 12 C9 17 12 22 16 28 C20 22 23 17 23 12 C23 8 20 4 16 4 Z" stroke="#b8975a" strokeWidth="1.2" fill="none" />
        <circle cx="16" cy="12" r="3" stroke="#b8975a" strokeWidth="1.2" />
        <path d="M13 4 L13 2 M16 3 L16 1 M19 4 L19 2" stroke="#b8975a" strokeWidth="1" strokeLinecap="round" />
      </svg>
    ),
    description:
      'We work with your scent brief — whether a reference fragrance, a mood board, or a detailed olfactory description — to develop a formulation aligned with your market positioning.',
    points: [
      'Inspired scent reference development',
      'Original formula creation',
      'Sample rounds and iterative refinement',
      'Concentration adjustment (EDT, EDP, Parfum)',
      'Stability and compatibility testing coordination',
    ],
  },
  {
    id: 'inspired',
    badge: 'OEM',
    title: 'Inspired Scent Development',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M8 28 L8 16 L16 8 L24 16 L24 28" stroke="#b8975a" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M12 28 L12 22 L16 20 L20 22 L20 28" stroke="#b8975a" strokeWidth="1" />
        <circle cx="16" cy="6" r="2" stroke="#b8975a" strokeWidth="1.2" />
      </svg>
    ),
    description:
      'For clients seeking a scent profile inspired by well-known market fragrances, we develop original formulations that capture the character and direction of a reference — legally and ethically, without copying proprietary formulas.',
    points: [
      'Reference fragrance analysis and direction',
      'Original formulation development',
      'Family and character matching',
      'Adjustable sillage and longevity',
      'Market-ready sample delivery',
    ],
  },
  {
    id: 'packaging',
    badge: 'ODM',
    title: 'Bottle & Packaging Design',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="10" y="6" width="12" height="22" rx="1" stroke="#b8975a" strokeWidth="1.2" />
        <rect x="13" y="3" width="6" height="4" stroke="#b8975a" strokeWidth="1" />
        <path d="M13 14 H19 M13 18 H17" stroke="#b8975a" strokeWidth="1" strokeLinecap="round" />
      </svg>
    ),
    description:
      'Select from established bottle forms and closure options, or work with our team to develop an original bottle silhouette for your brand. All packaging components — outer carton, inner tray, label, and gift box — are coordinated under one project.',
    points: [
      'Standard bottle selection and adaptation',
      'Custom bottle silhouette design',
      'Cap and closure options',
      'Label design application (your artwork)',
      'Outer carton and gift packaging',
    ],
  },
  {
    id: 'production',
    badge: 'OEM / ODM',
    title: 'Mass Production & Supply',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="4" y="10" width="18" height="14" rx="1" stroke="#b8975a" strokeWidth="1.2" />
        <path d="M22 14 L27 14 L29 19 L29 24 L22 24" stroke="#b8975a" strokeWidth="1.2" strokeLinejoin="round" />
        <circle cx="8" cy="26" r="2.5" stroke="#b8975a" strokeWidth="1.2" />
        <circle cx="24" cy="26" r="2.5" stroke="#b8975a" strokeWidth="1.2" />
      </svg>
    ),
    description:
      'After sample sign-off, we coordinate batch production, filling, assembly, and quality checks. Production is scheduled against agreed timelines, with export coordination from Guangzhou to your destination.',
    points: [
      'Batch production coordination',
      'Filling, capping, and assembly',
      'Quality control and inspection',
      'Export documentation support',
      'Delivery to freight forwarder or port',
    ],
  },
];

const PROCESS = [
  { step: '01', label: 'Share Requirements', detail: 'Scent brief, reference, packaging direction, target volume' },
  { step: '02', label: 'Select Fragrance', detail: 'Choose from collection or define custom brief' },
  { step: '03', label: 'Develop Samples', detail: 'Scent and packaging samples for evaluation' },
  { step: '04', label: 'Confirm Packaging', detail: 'Bottle, cap, label, carton, gift box approved' },
  { step: '05', label: 'Mass Production', detail: 'Filling, assembly, and quality inspection' },
  { step: '06', label: 'Global Delivery', detail: 'Export coordination, shipping to destination' },
];

const DIFF = [
  {
    title: 'OEM (Original Equipment Manufacturing)',
    description:
      "You provide the design specifications — formula direction, packaging concept, label artwork — and we produce to your brief. The final product is manufactured to your exact requirements using our production network.",
  },
  {
    title: 'ODM (Original Design Manufacturing)',
    description:
      "You select from or adapt our existing fragrance formulations, bottle designs, and packaging structures. You apply your brand identity to a ready-developed product system — faster to market with lower design investment.",
  },
];

export default function OemOdmPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        {/* Hero */}
        <section
          className="relative pt-32 pb-20 lg:pb-28 bg-[#1a1208] overflow-hidden"
          aria-labelledby="oem-heading"
        >
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            aria-hidden="true"
            style={{
              backgroundImage:
                'linear-gradient(#b8975a 1px, transparent 1px), linear-gradient(to right, #b8975a 1px, transparent 1px)',
              backgroundSize: '70px 70px',
            }}
          />
          <div
            className="absolute top-0 left-0 w-96 h-96 opacity-15 pointer-events-none"
            aria-hidden="true"
            style={{ background: 'radial-gradient(ellipse at top left, #b8975a 0%, transparent 70%)' }}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-10">
              <ol className="flex items-center gap-2 text-xs font-sans text-[#8a7d6b]">
                <li><Link href="/" className="hover:text-[#b8975a] transition-colors">Home</Link></li>
                <li aria-hidden="true"><span className="text-[#3d3020]">/</span></li>
                <li aria-current="page" className="text-[#c4b89a]">OEM &amp; ODM</li>
              </ol>
            </nav>

            <div className="max-w-3xl">
              <RevealOnScroll>
                <span className="eyebrow text-[#b8975a]">Manufacturing & Production</span>
                <h1 id="oem-heading" className="section-heading-light mt-4 mb-6 text-balance">
                  OEM &amp; ODM Perfume<br />
                  <em className="text-[#b8975a]" style={{ fontStyle: 'italic' }}>Production Services</em>
                </h1>
                <p className="font-sans text-base leading-relaxed text-[#c4b89a] max-w-xl mb-10">
                  Whether you are bringing your own fragrance concept to market or adapting an existing formula for your brand, EVA&apos;S TEMPT connects you with China&apos;s perfume manufacturing infrastructure — with consistent quality oversight from development to delivery.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="#inquiry-form" className="btn-gold">Get a Quote</Link>
                  <Link
                    href="/private-label"
                    className="btn-outline-gold"
                    style={{ borderColor: 'rgba(184,151,90,0.5)', color: '#c4b89a' }}
                  >
                    Private Label Services
                  </Link>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </section>

        {/* OEM vs ODM explanation */}
        <section className="py-20 bg-[#f2ede4]" aria-labelledby="oem-diff-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="text-center mb-12">
                <span className="eyebrow">Understanding the Difference</span>
                <h2 id="oem-diff-heading" className="section-heading mt-4">
                  OEM vs ODM — Which Suits Your Project?
                </h2>
              </div>
            </RevealOnScroll>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {DIFF.map((item, i) => (
                <RevealOnScroll key={item.title} delay={i * 100}>
                  <div className="p-10 bg-white border border-[#e0d5c4] hover:border-[#b8975a]/30 transition-colors">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-px h-8 bg-[#b8975a]" aria-hidden="true" />
                      <h3 className="font-serif text-2xl font-semibold text-[#1a1208]">{item.title}</h3>
                    </div>
                    <p className="font-sans text-sm leading-relaxed text-[#8a7d6b]">{item.description}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
            <RevealOnScroll delay={200}>
              <p className="mt-8 text-center font-sans text-sm text-[#8a7d6b]">
                Not sure which path fits your project?{' '}
                <Link href="#inquiry-form" className="text-[#b8975a] border-b border-[#b8975a]/40 hover:border-[#b8975a] transition-colors">
                  Contact us and we will advise.
                </Link>
              </p>
            </RevealOnScroll>
          </div>
        </section>

        {/* Four services */}
        <section className="py-24 bg-[#faf7f2]" aria-labelledby="oem-services-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="text-center mb-16">
                <span className="eyebrow">Capabilities</span>
                <h2 id="oem-services-heading" className="section-heading mt-4">
                  End-to-End Production Capabilities
                </h2>
              </div>
            </RevealOnScroll>

            <div className="space-y-6">
              {SERVICES.map((service, i) => (
                <RevealOnScroll key={service.id} delay={i * 70}>
                  <div
                    id={service.id}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-10 border border-[#e0d5c4] bg-white hover:border-[#b8975a]/30 hover:shadow-lg hover:shadow-[#1a1208]/04 transition-all duration-300"
                  >
                    <div className="lg:col-span-1 flex lg:flex-col items-start gap-4">
                      <div className="w-14 h-14 border border-[#e0d5c4] flex items-center justify-center flex-shrink-0">
                        {service.icon}
                      </div>
                    </div>
                    <div className="lg:col-span-5">
                      <span className="text-[10px] font-semibold tracking-widest uppercase font-sans text-[#b8975a] mb-2 block">
                        {service.badge}
                      </span>
                      <h3 className="font-serif text-2xl font-semibold text-[#1a1208] mb-3">{service.title}</h3>
                      <p className="font-sans text-sm leading-relaxed text-[#8a7d6b]">{service.description}</p>
                    </div>
                    <div className="lg:col-span-6">
                      <ul className="space-y-2.5" aria-label={`${service.title} capabilities`}>
                        {service.points.map((point) => (
                          <li key={point} className="flex items-center gap-3 font-sans text-sm text-[#2d2010]">
                            <span className="w-1 h-1 rounded-full bg-[#b8975a] flex-shrink-0" aria-hidden="true" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-24 bg-[#f2ede4]" aria-labelledby="oem-process-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="text-center mb-16">
                <span className="eyebrow">The Process</span>
                <h2 id="oem-process-heading" className="section-heading mt-4">
                  Six Steps From Brief to Delivery
                </h2>
              </div>
            </RevealOnScroll>

            <div className="relative">
              <div className="absolute top-8 left-0 right-0 h-px bg-[#e0d5c4] hidden lg:block" aria-hidden="true" />
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
                {PROCESS.map((step, i) => (
                  <RevealOnScroll key={step.step} delay={i * 60}>
                    <div className="flex flex-col items-center text-center">
                      <div className="relative z-10 w-16 h-16 rounded-full bg-[#faf7f2] border-2 border-[#b8975a]/40 flex items-center justify-center mb-4 hover:border-[#b8975a] transition-colors">
                        <span className="font-serif text-lg font-semibold text-[#b8975a]">{step.step}</span>
                      </div>
                      <h3 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#1a1208] mb-1">{step.label}</h3>
                      <p className="font-sans text-[11px] text-[#8a7d6b] leading-relaxed">{step.detail}</p>
                    </div>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          </div>
        </section>

        <GoldDivider className="opacity-30" />

        {/* Inquiry form */}
        <section id="inquiry-form" className="py-24 bg-[#faf7f2]" aria-labelledby="oem-form-heading">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="text-center mb-12">
                <span className="eyebrow">Request a Quote</span>
                <h2 id="oem-form-heading" className="section-heading mt-4 mb-4">
                  Start Your Production Inquiry
                </h2>
                <p className="font-sans text-sm leading-relaxed text-[#8a7d6b] max-w-md mx-auto">
                  Share your project scope and we will respond with a production overview and timeline. You can also reach us directly on WhatsApp.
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
              <InquiryForm defaultType="OEM / ODM Production" variant="light" />
            </RevealOnScroll>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
