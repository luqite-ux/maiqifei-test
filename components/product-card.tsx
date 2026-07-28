import Link from 'next/link';
import Image from 'next/image';
import type { PublicProduct } from '@/lib/products-db';

const FAMILY_COLORS: Record<string, string> = {
  Floral: '#d4a5b0',
  Woody: '#a07850',
  Leather: '#8a6040',
  Aquatic: '#6890a8',
  Spicy: '#c06040',
  Oriental: '#a06830',
  Chypre: '#6a8060',
};

interface ProductCardProps {
  product: PublicProduct;
  variant?: 'default' | 'compact';
}

export function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const accentColor =
    Object.entries(FAMILY_COLORS).find(([family]) =>
      product.facets.includes(family),
    )?.[1] ?? '#b8975a';

  return (
    <article className="product-card group flex flex-col bg-white border border-[#e8dfd0] overflow-hidden transition-shadow duration-300 hover:shadow-xl hover:shadow-[#1a1208]/08">
      {/* Image */}
      <Link
        href={`/products/${product.slug}`}
        className="block relative overflow-hidden bg-[#f2ede4] aspect-[4/5] flex-shrink-0"
        tabIndex={-1}
        aria-hidden="true"
      >
        <div className="product-card-img w-full h-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>
        {/* Gender badge */}
        <span
          className="absolute top-3 left-3 text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 bg-[#faf7f2]/90 text-[#8a7d6b] font-sans"
        >
          {product.gender}
        </span>
        {/* Family dot */}
        <span
          className="absolute top-3 right-3 w-3 h-3 rounded-full"
          style={{ backgroundColor: accentColor }}
          title={product.fragranceFamily}
          aria-label={`${product.fragranceFamily} fragrance family`}
        />
      </Link>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        <div className="mb-1">
          <span
            className="text-[10px] font-semibold tracking-widest uppercase font-sans"
            style={{ color: accentColor }}
          >
            {product.fragranceFamily}
          </span>
        </div>
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-serif text-xl font-semibold text-[#1a1208] leading-tight mb-1 hover:text-[#b8975a] transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-[#8a7d6b] font-sans mb-3">{product.sku}</p>

        {variant === 'default' && (
          <p className="text-sm text-[#2d2010]/60 leading-relaxed font-sans mb-4 line-clamp-2">
            {product.description}
          </p>
        )}

        {/* Notes preview */}
        <div className="mt-auto">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {product.topNotes.slice(0, 3).map((note) => (
              <span
                key={note}
                className="text-[10px] px-2 py-0.5 bg-[#faf7f2] border border-[#e0d5c4] text-[#8a7d6b] font-sans"
              >
                {note}
              </span>
            ))}
          </div>

          <div className="flex gap-2">
            <Link
              href={`/products/${product.slug}`}
              className="flex-1 text-center py-2 text-xs font-semibold tracking-widest uppercase border border-[#b8975a] text-[#b8975a] hover:bg-[#b8975a] hover:text-[#0f0a04] transition-colors font-sans"
            >
              View Details
            </Link>
            <Link
              href={`/contact?type=Request+a+Sample&sku=${product.sku}&product=${encodeURIComponent(product.name)}`}
              className="flex-1 text-center py-2 text-xs font-semibold tracking-widest uppercase bg-[#b8975a] text-[#0f0a04] hover:bg-[#d4af71] transition-colors font-sans"
            >
              Request Sample
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
