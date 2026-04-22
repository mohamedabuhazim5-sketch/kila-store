import Image from 'next/image'
import Link from 'next/link'
import type { Category } from '@/lib/types'

export function CollectionCard({ category }: { category: Category }) {
  const imageSrc = category.image?.trim() ? category.image : '/placeholder-collection.svg'

  return (
    <Link href={`/collections/${category.slug}`} className="collection-card premium-card premium-collection-card">
      <div className="collection-image-wrap premium-media-card">
        <Image src={imageSrc} alt={category.name} fill className="cover-image" />
        <div className="media-card-overlay" />
        <div className="collection-floating-label">Explore collection</div>
      </div>
      <div className="collection-content premium-card-body">
        <h3>{category.name}</h3>
        <p>{category.description}</p>
        <span className="collection-link-text">Shop this category</span>
      </div>
    </Link>
  )
}
