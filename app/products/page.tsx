import { Suspense } from 'react';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ProductFilters } from '@/components/product-filters';
import { ProductGrid } from '@/components/product-grid';
import { GoldDivider } from '@/components/ui/gold-divider';
import { InquiryCTASection } from '@/components/home/inquiry-cta-section';
import { fetchProductsData } from '@/lib/products-db';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Perfume Collection',
  description:
    "Browse EVA'S TEMPT's curated perfume collection — 14 signature fragrances available for private-label adaptation, wholesale, or as a starting point for your custom OEM/ODM development.",
};

export default async function ProductsPage() {
  const { products } = await fetchProductsData();
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        {/* Editorial header */}
        <section className="pt-32 pb-16 bg-[#f2ede4]" aria-labelledby="products-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex items-center gap-2 text-xs font-sans text-[#8a7d6b]">
                <li><a href="/" className="hover:text-[#b8975a] transition-colors">Home</a></li>
                <li aria-hidden="true"><span className="text-[#e0d5c4]">/</span></li>
                <li aria-current="page" className="text-[#1a1208]">Perfume</li>
              </ol>
            </nav>

            <div className="max-w-3xl">
              <span className="eyebrow">The Collection</span>
              <h1 id="products-heading" className="section-heading mt-4 mb-4">
                Perfume Collection
              </h1>
              <p className="font-sans text-base leading-relaxed text-[#8a7d6b] max-w-xl">
                Fourteen signature fragrances spanning Floral, Woody, Leather, Aquatic, and Spicy families. Each is available for private-label adaptation, direct B2B wholesale, or as an inspired reference for custom OEM/ODM development.
              </p>
            </div>
          </div>
          <GoldDivider className="mt-12 opacity-40" />
        </section>

        {/* Catalog with filters */}
        <section className="py-16 bg-[#faf7f2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
              {/* Filters sidebar */}
              <aside aria-label="Product filters" className="lg:col-span-1">
                <Suspense fallback={<FilterSkeleton />}>
                  <ProductFilters />
                </Suspense>
              </aside>

              {/* Product grid */}
              <div className="lg:col-span-3">
                <Suspense fallback={<GridSkeleton />}>
                  <ProductGrid products={products} />
                </Suspense>
              </div>
            </div>
          </div>
        </section>

        <InquiryCTASection />
      </main>
      <SiteFooter />
    </>
  );
}

function FilterSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-10 bg-[#e8dfd0] w-full" />
      <div className="h-24 bg-[#e8dfd0] w-full" />
      <div className="h-24 bg-[#e8dfd0] w-full" />
    </div>
  );
}

function GridSkeleton() {
  return (
    <div className="grid grid-cols-2 xl:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-[4/5] bg-[#e8dfd0]" />
          <div className="p-5 space-y-2 bg-white border border-[#e8dfd0]">
            <div className="h-4 bg-[#e8dfd0] w-3/4" />
            <div className="h-3 bg-[#e8dfd0] w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}
