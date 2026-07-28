'use client';

import { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import type { PublicProduct } from '@/lib/products-db';
import { ProductCard } from '@/components/product-card';

export function ProductGrid({ products }: { products: PublicProduct[] }) {
  const searchParams = useSearchParams();
  const selectedGender = searchParams.get('gender') ?? '';
  const selectedFamily = searchParams.get('family') ?? '';
  const searchQuery = searchParams.get('q') ?? '';

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (selectedGender && p.gender !== selectedGender) return false;
      if (selectedFamily && !p.facets.includes(selectedFamily)) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.fragranceFamily.toLowerCase().includes(q) ||
          p.topNotes.some((n) => n.toLowerCase().includes(q)) ||
          p.heartNotes.some((n) => n.toLowerCase().includes(q)) ||
          p.baseNotes.some((n) => n.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [selectedGender, selectedFamily, searchQuery]);

  if (filtered.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div
          className="w-20 h-20 border border-[#e0d5c4] flex items-center justify-center mb-6"
          aria-hidden="true"
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M8 24 C8 16 11 10 16 8 C21 10 24 16 24 24" stroke="#b8975a" strokeWidth="1" strokeLinecap="round" fill="none" />
            <path d="M12 24 C12 19 14 15 16 14 C18 15 20 19 20 24" stroke="#b8975a" strokeWidth="0.8" strokeLinecap="round" fill="none" />
            <path d="M10 24 H22" stroke="#b8975a" strokeWidth="1" strokeLinecap="round" />
            <circle cx="16" cy="8" r="2" stroke="#b8975a" strokeWidth="0.8" fill="none" />
          </svg>
        </div>
        <h3 className="font-serif text-2xl text-[#1a1208] mb-3">No Perfumes Found</h3>
        <p className="font-sans text-sm text-[#8a7d6b] max-w-xs leading-relaxed mb-6">
          No perfumes match your current filters. Try adjusting your search or clearing the filters.
        </p>
      </div>
    );
  }

  return (
    <div>
      <p className="font-sans text-xs text-[#8a7d6b] mb-6 tracking-wide">
        Showing {filtered.length} of {products.length} perfumes
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
