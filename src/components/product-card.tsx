import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Product } from '@/lib/types'
import { formatCurrency } from '@/lib/format'

export function ProductCard({ product }: { product: Product }) {
  const cover = product.images.find((image) => image.isCover) || product.images[0]
  const imageSrc = cover?.url?.trim() ? cover.url : '/placeholder-product.svg'
  const topBadge = product.badge || (product.bestSeller ? 'Best Seller' : product.categoryName)

  return (
    <article className="product-card premium-card">
      <Link href={`/shop/${product.slug}`} className="product-card-image premium-media-card">
        <Image src={imageSrc} alt={cover?.alt || product.name} fill className="cover-image" />
        <div className="media-card-overlay" />
        <div className="media-card-top">
          <span className="badge">{topBadge}</span>
          <span className="badge badge-soft">{product.gender}</span>
        </div>
        <div className="media-card-bottom">
          <span>{product.family}</span>
          <strong>View details</strong>
        </div>
      </Link>

      <div className="product-card-body premium-card-body">
        <div className="product-card-top">
          <Link href={`/shop/${product.slug}`} className="product-title-link">
            <h3>{product.name}</h3>
          </Link>
          <Link href={`/shop/${product.slug}`} className="icon-link" aria-label={`View ${product.name}`}>
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <p className="product-short">{product.shortDescription}</p>

        <div className="price-row premium-price-row">
          <strong>{formatCurrency(product.price)}</strong>
          {product.comparePrice ? <span>{formatCurrency(product.comparePrice)}</span> : null}
        </div>

        <div className="product-meta">
          <span>{product.family}</span>
          <span>{product.variants.length} sizes</span>
        </div>
      </div>
    </article>
  )
}
