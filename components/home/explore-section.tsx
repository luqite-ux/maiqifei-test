import Link from 'next/link';
import { RevealOnScroll } from '@/components/ui/reveal-on-scroll';

const PROFILES = [
  {
    label: "Women's Perfume",
    href: '/products?gender=Women',
    description: 'Floral, chypre, and soft oriental compositions for feminine fragrance brands.',
    bg: '#e8d5d0',
    accent: '#c08060',
  },
  {
    label: "Men's Perfume",
    href: '/products?gender=Men',
    description: 'Woody, leather, and aquatic foundations for contemporary masculine collections.',
    bg: '#d0d8e0',
    accent: '#506878',
  },
  {
    label: 'Unisex Perfume',
    href: '/products?gender=Unisex',
    description: 'Boundary-free fragrances crafted for modern, gender-neutral brand positioning.',
    bg: '#d8d5c8',
    accent: '#707060',
  },
];

const FAMILIES = [
  { label: 'Floral', href: '/products?family=Floral', color: '#d4a5b0' },
  { label: 'Woody', href: '/products?family=Woody', color: '#a07850' },
  { label: 'Leather', href: '/products?family=Leather', color: '#8a6040' },
  { label: 'Aquatic', href: '/products?family=Aquatic', color: '#6890a8' },
  { label: 'Spicy', href: '/products?family=Spicy', color: '#c06040' },
];

export function ExploreSection() {
  return (
    <section
      className="py-24 lg:py-32 bg-[#faf7f2]"
      aria-labelledby="explore-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <RevealOnScroll>
            <span className="eyebrow">Explore the Collection</span>
            <h2 id="explore-heading" className="section-heading mt-4">
              Browse by Profile
            </h2>
          </RevealOnScroll>
        </div>

        {/* Gender profiles */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {PROFILES.map((profile, i) => (
            <RevealOnScroll key={profile.label} delay={i * 80}>
              <Link
                href={profile.href}
                className="group relative block overflow-hidden"
                aria-label={`Browse ${profile.label}`}
              >
                <div
                  className="aspect-[3/2] flex flex-col justify-end p-8 transition-transform duration-500 group-hover:scale-[1.01]"
                  style={{ backgroundColor: profile.bg }}
                >
                  {/* Decorative line art */}
                  <div
                    className="absolute inset-0 opacity-[0.06]"
                    aria-hidden="true"
                    style={{
                      backgroundImage: `radial-gradient(circle at 30% 30%, ${profile.accent}80 0%, transparent 60%)`,
                    }}
                  />
                  <div className="relative">
                    <h3
                      className="font-serif text-2xl font-semibold mb-2"
                      style={{ color: profile.accent }}
                    >
                      {profile.label}
                    </h3>
                    <p className="font-sans text-xs leading-relaxed text-[#2d2010]/60 mb-4">
                      {profile.description}
                    </p>
                    <span
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase font-sans"
                      style={{ color: profile.accent }}
                    >
                      Browse
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                        <path d="M2 7 H12 M8 3 L12 7 L8 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>

        {/* Fragrance family pills */}
        <RevealOnScroll>
          <div className="text-center">
            <p className="font-sans text-xs font-semibold tracking-widest uppercase text-[#8a7d6b] mb-6">
              Browse by Fragrance Family
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {FAMILIES.map(({ label, href, color }) => (
                <Link
                  key={label}
                  href={href}
                  className="flex items-center gap-2 px-5 py-2.5 border border-[#e0d5c4] bg-white hover:border-current text-sm font-semibold tracking-wider uppercase font-sans transition-colors"
                  style={{ color }}
                  aria-label={`Browse ${label} perfumes`}
                >
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: color }}
                    aria-hidden="true"
                  />
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
