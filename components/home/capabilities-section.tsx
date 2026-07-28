import { RevealOnScroll } from '@/components/ui/reveal-on-scroll';

const CAPABILITIES = [
  {
    number: '01',
    title: 'Fragrance Development',
    description:
      'Create a completely original scent from scratch. Our network of perfumers works with your brief — mood, ingredient preferences, target audience — to develop unique fragrance formulas for your brand.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <circle cx="14" cy="14" r="6" stroke="#b8975a" strokeWidth="1" fill="none" />
        <circle cx="14" cy="14" r="11" stroke="#b8975a" strokeWidth="0.6" strokeDasharray="2 3" fill="none" />
        <path d="M14 8 V6 M14 22 V20 M8 14 H6 M22 14 H20" stroke="#b8975a" strokeWidth="1" strokeLinecap="round" />
        <circle cx="14" cy="14" r="2" fill="#b8975a" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Inspired Scent Development',
    description:
      "Identify a reference fragrance that captures your brand's direction. Our development process interprets and adapts that inspiration into a distinct formula — fully owned by your label.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M6 22 C6 14 10 8 14 6 C18 8 22 14 22 22" stroke="#b8975a" strokeWidth="1" strokeLinecap="round" fill="none" />
        <path d="M10 22 C10 17 12 13 14 12 C16 13 18 17 18 22" stroke="#b8975a" strokeWidth="0.8" strokeLinecap="round" fill="none" />
        <path d="M8 22 H20" stroke="#b8975a" strokeWidth="1" strokeLinecap="round" />
        <circle cx="14" cy="6" r="2" stroke="#b8975a" strokeWidth="0.8" fill="none" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Bottle & Packaging Customization',
    description:
      'Select from a range of bottle profiles, closures, and collar options. Add custom printing, hot stamping, ribbon, and outer carton design — all coordinated through a single supply-chain contact.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="9" y="8" width="10" height="16" rx="1" stroke="#b8975a" strokeWidth="1" fill="none" />
        <rect x="11" y="5" width="6" height="4" rx="0.5" stroke="#b8975a" strokeWidth="0.8" fill="none" />
        <path d="M9 12 H19" stroke="#b8975a" strokeWidth="0.6" />
        <path d="M12 16 H16 M12 19 H15" stroke="#b8975a" strokeWidth="0.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Private Label & Mass Production',
    description:
      'Apply your brand identity — name, logo, label design — to our existing formulas or your custom development. Scale from initial production runs to full mass-production volumes for global retail.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="4" y="16" width="8" height="8" rx="0.5" stroke="#b8975a" strokeWidth="0.8" fill="none" />
        <rect x="16" y="16" width="8" height="8" rx="0.5" stroke="#b8975a" strokeWidth="0.8" fill="none" />
        <rect x="10" y="4" width="8" height="8" rx="0.5" stroke="#b8975a" strokeWidth="0.8" fill="none" />
        <path d="M8 16 L14 12 M20 16 L14 12" stroke="#b8975a" strokeWidth="0.7" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function CapabilitiesSection() {
  return (
    <section
      className="py-24 lg:py-32 bg-[#0f0a04] text-[#faf7f2]"
      aria-labelledby="capabilities-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div>
            <RevealOnScroll>
              <span className="eyebrow">Our Services</span>
              <h2
                id="capabilities-heading"
                className="section-heading-light mt-4"
              >
                Four Ways to Build<br />Your Fragrance Brand
              </h2>
            </RevealOnScroll>
          </div>
          <div className="flex items-end">
            <RevealOnScroll delay={100}>
              <p className="font-sans text-sm leading-relaxed text-[#c4b89a]">
                From a single-step private label to a fully bespoke development program — our services are modular so you can engage at exactly the right stage for your brand.
              </p>
            </RevealOnScroll>
          </div>
        </div>

        {/* Capabilities grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#2d2010]/50">
          {CAPABILITIES.map((cap, i) => (
            <RevealOnScroll key={cap.number} delay={i * 100}>
              <div className="bg-[#0f0a04] p-10 lg:p-12 flex flex-col gap-6 group hover:bg-[#1a1208] transition-colors duration-300">
                <div className="flex items-start justify-between">
                  {cap.icon}
                  <span className="font-serif text-5xl text-[#b8975a]/15 font-semibold leading-none">
                    {cap.number}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#faf7f2] mb-3">
                    {cap.title}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-[#8a7d6b] group-hover:text-[#c4b89a] transition-colors">
                    {cap.description}
                  </p>
                </div>
                <div className="mt-auto pt-4 border-t border-[#2d2010]">
                  <div className="h-0.5 w-0 bg-[#b8975a] group-hover:w-16 transition-all duration-500" aria-hidden="true" />
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
