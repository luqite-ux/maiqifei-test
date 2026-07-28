'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';
import { FRAGRANCE_FAMILIES, GENDER_OPTIONS } from '@/lib/constants';

export function ProductFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selectedGender = searchParams.get('gender') ?? '';
  const selectedFamily = searchParams.get('family') ?? '';
  const searchQuery = searchParams.get('q') ?? '';

  const updateParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams],
  );

  const clearAll = () => {
    router.push(pathname, { scroll: false });
  };

  const hasFilters = selectedGender || selectedFamily || searchQuery;

  return (
    <div className="flex flex-col gap-6">
      {/* Search */}
      <div>
        <label htmlFor="product-search" className="block text-xs font-semibold tracking-widest uppercase text-[#8a7d6b] mb-2 font-sans">
          Search
        </label>
        <div className="relative">
          <input
            id="product-search"
            type="search"
            value={searchQuery}
            onChange={(e) => updateParam('q', e.target.value)}
            placeholder="Search perfumes…"
            className="w-full pl-9 pr-4 py-2.5 text-sm border border-[#e0d5c4] bg-white text-[#1a1208] placeholder:text-[#8a7d6b] focus:outline-none focus:ring-2 focus:ring-[#b8975a]/40 font-sans"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a7d6b]"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.2" />
            <path d="M9.5 9.5 L13 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* Gender filter */}
      <div>
        <p className="text-xs font-semibold tracking-widest uppercase text-[#8a7d6b] mb-3 font-sans">
          Gender
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => updateParam('gender', '')}
            className={`px-4 py-2 text-xs font-semibold tracking-widest uppercase font-sans border transition-colors ${
              !selectedGender
                ? 'bg-[#b8975a] text-[#0f0a04] border-[#b8975a]'
                : 'bg-white text-[#8a7d6b] border-[#e0d5c4] hover:border-[#b8975a] hover:text-[#b8975a]'
            }`}
          >
            All
          </button>
          {GENDER_OPTIONS.map((gender) => (
            <button
              key={gender}
              type="button"
              onClick={() => updateParam('gender', selectedGender === gender ? '' : gender)}
              className={`px-4 py-2 text-xs font-semibold tracking-widest uppercase font-sans border transition-colors ${
                selectedGender === gender
                  ? 'bg-[#b8975a] text-[#0f0a04] border-[#b8975a]'
                  : 'bg-white text-[#8a7d6b] border-[#e0d5c4] hover:border-[#b8975a] hover:text-[#b8975a]'
              }`}
              aria-pressed={selectedGender === gender}
            >
              {gender}
            </button>
          ))}
        </div>
      </div>

      {/* Fragrance family filter */}
      <div>
        <p className="text-xs font-semibold tracking-widest uppercase text-[#8a7d6b] mb-3 font-sans">
          Fragrance Family
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => updateParam('family', '')}
            className={`px-4 py-2 text-xs font-semibold tracking-widest uppercase font-sans border transition-colors ${
              !selectedFamily
                ? 'bg-[#b8975a] text-[#0f0a04] border-[#b8975a]'
                : 'bg-white text-[#8a7d6b] border-[#e0d5c4] hover:border-[#b8975a] hover:text-[#b8975a]'
            }`}
          >
            All
          </button>
          {FRAGRANCE_FAMILIES.map((family) => (
            <button
              key={family}
              type="button"
              onClick={() => updateParam('family', selectedFamily === family ? '' : family)}
              className={`px-4 py-2 text-xs font-semibold tracking-widest uppercase font-sans border transition-colors ${
                selectedFamily === family
                  ? 'bg-[#b8975a] text-[#0f0a04] border-[#b8975a]'
                  : 'bg-white text-[#8a7d6b] border-[#e0d5c4] hover:border-[#b8975a] hover:text-[#b8975a]'
              }`}
              aria-pressed={selectedFamily === family}
            >
              {family}
            </button>
          ))}
        </div>
      </div>

      {/* Clear filters */}
      {hasFilters && (
        <button
          type="button"
          onClick={clearAll}
          className="text-xs font-semibold tracking-widest uppercase text-[#b8975a] border-b border-[#b8975a]/30 hover:border-[#b8975a] transition-colors self-start font-sans"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );
}
