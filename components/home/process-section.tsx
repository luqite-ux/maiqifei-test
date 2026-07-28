import Link from 'next/link';
import { RevealOnScroll } from '@/components/ui/reveal-on-scroll';

const STEPS = [
  {
    step: '01',
    title: 'Share Requirements',
    description:
      'Tell us about your brand, your target customer, and your fragrance vision. Complete our inquiry form or reach out via WhatsApp to begin the conversation.',
  },
  {
    step: '02',
    title: 'Select Fragrance',
    description:
      'Choose from our existing collection as a starting point, or commission a bespoke development brief. We align scent direction, concentration, and bottle form to your brand identity.',
  },
  {
    step: '03',
    title: 'Develop Samples',
    description:
      'Our perfume production partners develop and refine fragrance samples based on your brief. You review, request adjustments, and approve the final formulation.',
  },
  {
    step: '04',
    title: 'Confirm Packaging',
    description:
      'Select your bottle, closure, label design, and outer packaging. We coordinate all packaging components through a single supply-chain contact point.',
  },
  {
    step: '05',
    title: 'Mass Production',
    description:
      'Once samples and packaging are approved, we proceed to full production. Our quality oversight process ensures consistent results across every unit.',
  },
  {
    step: '06',
    title: 'Global Delivery',
    description:
      'Products are packaged, inspected, and dispatched via your preferred freight method. We support international logistics for brands distributing across multiple markets.',
  },
];

export function ProcessSection() {
  return (
    <section
      className="py-24 lg:py-32 bg-[#faf7f2]"
      aria-labelledby="process-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <RevealOnScroll>
            <span className="eyebrow">How It Works</span>
            <h2 id="process-heading" className="section-heading mt-4 mb-4">
              Six Steps from Brief to Delivery
            </h2>
            <p className="font-sans text-base text-[#8a7d6b] max-w-xl mx-auto leading-relaxed">
              A structured process built for global B2B clients — designed to move efficiently from your first inquiry to finished, shelf-ready product.
            </p>
          </RevealOnScroll>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
          {STEPS.map((step, i) => (
            <RevealOnScroll key={step.step} delay={i * 80}>
              <div className="relative p-8 lg:p-10 border border-[#e0d5c4] group hover:border-[#b8975a]/40 hover:bg-white transition-all duration-300">
                {/* Step number */}
                <div className="flex items-start justify-between mb-6">
                  <span className="font-serif text-6xl font-semibold text-[#b8975a]/10 leading-none group-hover:text-[#b8975a]/20 transition-colors">
                    {step.step}
                  </span>
                  {/* Connector line for desktop */}
                  {i < STEPS.length - 1 && (
                    <div
                      className="hidden lg:flex items-center absolute -right-px top-1/2 -translate-y-1/2 z-10"
                      aria-hidden="true"
                    >
                      <div className="w-px h-8 bg-[#e0d5c4] group-hover:bg-[#b8975a]/30 transition-colors" />
                    </div>
                  )}
                </div>

                {/* Gold dot + line */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-2 h-2 rounded-full bg-[#b8975a] flex-shrink-0" aria-hidden="true" />
                  <div className="flex-1 h-px bg-[#e0d5c4]" aria-hidden="true" />
                </div>

                <h3 className="font-serif text-xl font-semibold text-[#1a1208] mb-3">
                  {step.title}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-[#8a7d6b]">
                  {step.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <RevealOnScroll>
            <Link href="/oem-odm" className="btn-outline-gold">
              Learn More About Our Process
            </Link>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
