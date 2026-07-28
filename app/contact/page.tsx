'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { InquiryForm } from '@/components/inquiry-form';
import { GoldDivider } from '@/components/ui/gold-divider';
import { RevealOnScroll } from '@/components/ui/reveal-on-scroll';
import {
  COMPANY_NAME,
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_WHATSAPP,
  COMPANY_WHATSAPP_LINK,
} from '@/lib/constants';

const QUICK_INQUIRY_TYPES = [
  { label: 'General Inquiry', value: 'General Inquiry' },
  { label: 'Request a Sample', value: 'Request a Sample' },
  { label: 'Get a Quote', value: 'Get a Quote' },
  { label: 'Private Label Project', value: 'Private Label Project' },
  { label: 'OEM / ODM Production', value: 'OEM / ODM Production' },
];

function ContactFormSection() {
  const params = useSearchParams();
  const type = params.get('type') ?? 'General Inquiry';
  const sku = params.get('sku') ?? '';
  const product = params.get('product') ?? '';

  return (
    <InquiryForm
      defaultType={type}
      defaultSku={sku}
      defaultProductName={product}
      variant="light"
    />
  );
}

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        {/* Header */}
        <section
          className="relative pt-32 pb-16 bg-[#f2ede4] overflow-hidden"
          aria-labelledby="contact-heading"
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
                <li aria-current="page" className="text-[#1a1208]">Contact</li>
              </ol>
            </nav>

            <div className="max-w-2xl">
              <RevealOnScroll>
                <span className="eyebrow">Get in Touch</span>
                <h1 id="contact-heading" className="section-heading mt-4 mb-5 text-balance">
                  Let&apos;s Talk About<br />
                  <em className="text-[#b8975a]" style={{ fontStyle: 'italic' }}>Your Fragrance Project</em>
                </h1>
                <p className="font-sans text-base leading-relaxed text-[#2d2010]/70">
                  Whether you are requesting a sample, exploring a private-label collaboration, or seeking a production quote — complete the form below and our team will respond within two business days.
                </p>
              </RevealOnScroll>
            </div>
          </div>
          <GoldDivider className="mt-12 opacity-40" />
        </section>

        {/* Main content */}
        <section className="py-20 bg-[#faf7f2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              {/* Sidebar */}
              <aside className="lg:col-span-4 space-y-10">
                {/* Quick links */}
                <RevealOnScroll>
                  <div>
                    <h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#b8975a] mb-5">
                      Inquiry Types
                    </h2>
                    <ul className="space-y-2">
                      {QUICK_INQUIRY_TYPES.map((type) => (
                        <li key={type.value}>
                          <Link
                            href={`/contact?type=${encodeURIComponent(type.value)}`}
                            className="flex items-center gap-3 py-2.5 px-4 border border-[#e0d5c4] bg-white text-sm font-sans text-[#1a1208] hover:border-[#b8975a]/40 hover:text-[#b8975a] transition-colors group"
                          >
                            <span className="w-1 h-1 rounded-full bg-[#b8975a] opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                            {type.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </RevealOnScroll>

                <GoldDivider className="opacity-30" />

                {/* Contact details */}
                <RevealOnScroll delay={80}>
                  <div>
                    <h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#b8975a] mb-5">
                      Direct Contact
                    </h2>
                    <div className="space-y-5">
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 border border-[#e0d5c4] flex items-center justify-center flex-shrink-0">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="#b8975a" />
                          </svg>
                        </div>
                        <div>
                          <span className="block text-[10px] font-semibold tracking-widest uppercase font-sans text-[#8a7d6b] mb-1">Email</span>
                          <a
                            href={`mailto:${COMPANY_EMAIL}`}
                            className="text-sm font-sans text-[#1a1208] hover:text-[#b8975a] transition-colors"
                          >
                            {COMPANY_EMAIL}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 border border-[#e0d5c4] flex items-center justify-center flex-shrink-0">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="#b8975a" aria-hidden="true">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                          </svg>
                        </div>
                        <div>
                          <span className="block text-[10px] font-semibold tracking-widest uppercase font-sans text-[#8a7d6b] mb-1">WhatsApp</span>
                          <a
                            href={COMPANY_WHATSAPP_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-sans text-[#1a1208] hover:text-[#b8975a] transition-colors"
                          >
                            {COMPANY_WHATSAPP}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 border border-[#e0d5c4] flex items-center justify-center flex-shrink-0">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#b8975a" />
                          </svg>
                        </div>
                        <div>
                          <span className="block text-[10px] font-semibold tracking-widest uppercase font-sans text-[#8a7d6b] mb-1">Address</span>
                          <address className="text-sm font-sans text-[#1a1208] not-italic leading-relaxed">
                            {COMPANY_ADDRESS}
                          </address>
                          <p className="text-xs font-sans text-[#8a7d6b] mt-1">{COMPANY_NAME}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>

                <GoldDivider className="opacity-30" />

                {/* WhatsApp CTA */}
                <RevealOnScroll delay={120}>
                  <a
                    href={COMPANY_WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366]/10 border border-[#25D366]/40 text-[#25D366] text-xs font-semibold tracking-widest uppercase font-sans hover:bg-[#25D366]/20 transition-colors"
                    aria-label="Contact us on WhatsApp"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Message Us on WhatsApp
                  </a>
                </RevealOnScroll>
              </aside>

              {/* Form */}
              <div className="lg:col-span-8">
                <RevealOnScroll delay={80}>
                  <div className="mb-8">
                    <h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#b8975a] mb-2">
                      Inquiry Form
                    </h2>
                    <p className="font-sans text-sm text-[#8a7d6b]">
                      Fields marked <span className="text-[#b8975a]">*</span> are required. We respond within two business days.
                    </p>
                  </div>
                  <Suspense fallback={<div className="h-96 animate-pulse bg-[#f2ede4]" />}>
                    <ContactFormSection />
                  </Suspense>
                </RevealOnScroll>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
