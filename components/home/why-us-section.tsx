import { RevealOnScroll } from '@/components/ui/reveal-on-scroll';

const STRENGTHS = [
  {
    title: 'Experienced Manufacturing Network',
    description:
      'We work with established perfume producers and certified personal-care factories with deep expertise in fragrance production — partners selected for quality and reliability.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 21 L3 9 L12 3 L21 9 L21 21" stroke="#b8975a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="9" y="15" width="6" height="6" stroke="#b8975a" strokeWidth="1.2" />
        <path d="M9 9 H15 V14 H9 Z" stroke="#b8975a" strokeWidth="1" />
      </svg>
    ),
  },
  {
    title: 'Flexible Fragrance & Packaging Solutions',
    description:
      'Whether you need a simple private-label run from our existing collection or a fully customized bottle and formula, our modular service approach adapts to your brand requirements.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3 L3 8 L12 13 L21 8 Z" stroke="#b8975a" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M3 12 L12 17 L21 12" stroke="#b8975a" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M3 16 L12 21 L21 16" stroke="#b8975a" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Consistent Product Quality',
    description:
      "Quality oversight is embedded throughout our process — from formulation and sampling to filling and final packaging. Each production run meets the standard set during the approval phase.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="#b8975a" strokeWidth="1.2" />
        <path d="M8 12 L11 15 L16 9" stroke="#b8975a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Competitive Supply-Chain Execution',
    description:
      'Operating from Guangzhou — one of China\'s primary export hubs — gives us access to cost-effective manufacturing, component sourcing, and export logistics for fragrance and cosmetic products.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2 C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="#b8975a" strokeWidth="1.2" />
        <path d="M2 12 H22 M12 2 C9 6 9 18 12 22 M12 2 C15 6 15 18 12 22" stroke="#b8975a" strokeWidth="1" />
      </svg>
    ),
  },
  {
    title: 'Efficient Delivery Coordination',
    description:
      'We coordinate production timelines and shipping schedules to meet your market deadlines. Our cross-border supply-chain experience supports reliable delivery to international buyers.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="7" width="14" height="10" rx="1" stroke="#b8975a" strokeWidth="1.2" />
        <path d="M16 10 L20 10 L22 14 L22 17 L16 17" stroke="#b8975a" strokeWidth="1.2" strokeLinejoin="round" />
        <circle cx="6" cy="19" r="2" stroke="#b8975a" strokeWidth="1.2" />
        <circle cx="18" cy="19" r="2" stroke="#b8975a" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    title: 'Private-Label Fragrance Specialization',
    description:
      'Our core strength is fragrance. From scent brief to finished bottle, private-label perfume development is the service we have built our supply-chain capability around.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 3 H15 V7 H9 Z" stroke="#b8975a" strokeWidth="1.2" />
        <path d="M7 7 H17 L19 21 H5 Z" stroke="#b8975a" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M9 11 H15 M9 15 H13" stroke="#b8975a" strokeWidth="1" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function WhyUsSection() {
  return (
    <section
      className="py-24 lg:py-32 bg-[#f2ede4]"
      aria-labelledby="why-us-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-5">
            <RevealOnScroll>
              <span className="eyebrow">Why EVA&apos;S TEMPT</span>
              <h2 id="why-us-heading" className="section-heading mt-4">
                What Sets Our Supply Chain Apart
              </h2>
            </RevealOnScroll>
          </div>
          <div className="lg:col-span-7 flex items-end">
            <RevealOnScroll delay={100}>
              <p className="font-sans text-base leading-relaxed text-[#8a7d6b]">
                B2B fragrance buyers choose EVA&apos;S TEMPT for the combination of manufacturing depth, service flexibility, and direct supply-chain access that supports private-label perfume at scale.
              </p>
            </RevealOnScroll>
          </div>
        </div>

        {/* Strengths grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STRENGTHS.map((item, i) => (
            <RevealOnScroll key={item.title} delay={i * 80}>
              <div className="flex flex-col gap-4 p-8 bg-white border border-[#e0d5c4] hover:border-[#b8975a]/30 hover:shadow-lg hover:shadow-[#1a1208]/04 transition-all duration-300">
                <div className="w-10 h-10 flex items-center justify-center border border-[#e0d5c4]">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#1a1208] mb-2">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-[#8a7d6b]">
                    {item.description}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
