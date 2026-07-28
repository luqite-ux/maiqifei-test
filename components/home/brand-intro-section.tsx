import { RevealOnScroll } from '@/components/ui/reveal-on-scroll';
import { GoldDivider } from '@/components/ui/gold-divider';
import { BotanicalSprig } from '@/components/ui/botanical-svg';

export function BrandIntroSection() {
  return (
    <section
      className="py-24 lg:py-32 bg-[#faf7f2]"
      aria-labelledby="brand-intro-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left: decorative element */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <RevealOnScroll>
              <div className="relative">
                <div
                  className="w-72 h-72 lg:w-80 lg:h-80 border border-[#b8975a]/20 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <div className="absolute inset-4 border border-[#b8975a]/10" />
                  <div className="text-center">
                    <BotanicalSprig strokeColor="#b8975a" size={70} className="opacity-60 mx-auto" />
                    <div className="mt-4">
                      <span
                        className="font-serif text-5xl text-[#b8975a] block"
                        style={{ fontStyle: 'italic' }}
                      >
                        Eva
                      </span>
                      <div className="mt-2 w-20 h-px mx-auto bg-[#b8975a]/30" />
                      <span className="mt-2 text-[9px] font-semibold tracking-[0.22em] uppercase text-[#8a7d6b] block font-sans">
                        EVA&apos;S TEMPT
                      </span>
                    </div>
                  </div>
                </div>
                {/* Corner accents */}
                <div className="absolute -top-2 -left-2 w-6 h-6 border-t border-l border-[#b8975a]" aria-hidden="true" />
                <div className="absolute -top-2 -right-2 w-6 h-6 border-t border-r border-[#b8975a]" aria-hidden="true" />
                <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b border-l border-[#b8975a]" aria-hidden="true" />
                <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b border-r border-[#b8975a]" aria-hidden="true" />
              </div>
            </RevealOnScroll>
          </div>

          {/* Right: text */}
          <div className="lg:col-span-8">
            <RevealOnScroll delay={100}>
              <span className="eyebrow">About EVA&apos;S TEMPT</span>
            </RevealOnScroll>
            <RevealOnScroll delay={150}>
              <h2
                id="brand-intro-heading"
                className="section-heading mt-4 mb-6 text-balance"
              >
                A Perfume Collection and a<br />
                Private-Label Supply Chain — In One
              </h2>
            </RevealOnScroll>
            <RevealOnScroll delay={200}>
              <p className="font-sans text-base leading-relaxed text-[#2d2010]/70 mb-6">
                EVA&apos;S TEMPT by Guangzhou Maiqifei Cross Border Supply Chain Co., Ltd. brings together two things B2B fragrance buyers need most: a curated portfolio of ready-to-order perfumes and the manufacturing depth to develop entirely bespoke private-label fragrances.
              </p>
              <p className="font-sans text-base leading-relaxed text-[#2d2010]/70 mb-10">
                Whether you want to stock an existing scent under your own label or commission a completely new fragrance from concept to bottle, our network of experienced perfume producers and certified personal-care factories can deliver — with consistent quality and a supply chain built for global distribution.
              </p>
            </RevealOnScroll>

            <GoldDivider className="mb-8 opacity-50" />

            <RevealOnScroll delay={250}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  {
                    label: 'Existing Collection',
                    description: '14 signature perfumes ready for private-label adaptation.',
                  },
                  {
                    label: 'Custom Development',
                    description: 'Bespoke fragrance creation from scent brief to final formula.',
                  },
                  {
                    label: 'Global Delivery',
                    description: 'Supply-chain logistics designed for cross-border distribution.',
                  },
                ].map(({ label, description }) => (
                  <div key={label} className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#b8975a] flex-shrink-0" aria-hidden="true" />
                      <span className="text-xs font-semibold tracking-widest uppercase text-[#b8975a] font-sans">
                        {label}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#8a7d6b] font-sans">{description}</p>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
