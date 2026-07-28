import Link from 'next/link';
import { fetchProductsData } from '@/lib/products-db';
import { ProductCard } from '@/components/product-card';
import { RevealOnScroll } from '@/components/ui/reveal-on-scroll';
import { GoldDivider } from '@/components/ui/gold-divider';

export async function FeaturedProductsSection() {
  const { products } = await fetchProductsData();
  const featured = products.slice(0, 6);

  return (
    <section
      className="py-24 lg:py-32 bg-[#f2ede4]"
      aria-labelledby="featured-products-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <RevealOnScroll>
            <span className="eyebrow">The Collection</span>
            <h2
              id="featured-products-heading"
              className="section-heading mt-4 mb-4"
            >
              Featured Perfumes
            </h2>
            <p className="font-sans text-base text-[#8a7d6b] max-w-xl mx-auto leading-relaxed">
              Explore our signature collection — each fragrance available for private-label adaptation, direct wholesale, or as a starting point for your custom development.
            </p>
          </RevealOnScroll>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.slice(0, 6).map((product, i) => (
            <RevealOnScroll key={product.id} delay={i * 80}>
              <ProductCard product={product} />
            </RevealOnScroll>
          ))}
        </div>

        <GoldDivider className="mt-16 mb-10 opacity-40" />

        {/* CTA */}
        <div className="text-center">
          <p className="font-sans text-sm text-[#8a7d6b] mb-6">
            14 perfumes across Floral, Woody, Leather, Aquatic, and Spicy families
          </p>
          <Link href="/products" className="btn-gold">
            View Complete Collection
          </Link>
        </div>
      </div>
    </section>
  );
}
