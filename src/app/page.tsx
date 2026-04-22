import Link from 'next/link'
import { Sparkles, ShieldCheck, Gift, Truck, MessageCircleMore, BadgeDollarSign } from 'lucide-react'
import { CollectionCard } from '@/components/collection-card'
import { ProductCard } from '@/components/product-card'
import { SectionHeading } from '@/components/section-heading'
import { getCategories, getFeaturedProducts, getHeroSlides, getSiteSettings } from '@/lib/queries'
import { paymentMethodLabels } from '@/lib/constants'

const trustItems = [
  {
    icon: Truck,
    title: 'Free shipping',
    text: 'Clear pricing with no extra shipping fee on checkout.'
  },
  {
    icon: MessageCircleMore,
    title: 'WhatsApp support',
    text: 'Fast order confirmation and direct customer help.'
  },
  {
    icon: Gift,
    title: 'Gift-ready feel',
    text: 'Luxury presentation that fits premium fragrance gifting.'
  },
  {
    icon: ShieldCheck,
    title: 'Trusted payment flow',
    text: 'Simple local payment options designed for your customers.'
  }
]

export default async function HomePage() {
  const [settings, slides, categories, featuredProducts] = await Promise.all([
    getSiteSettings(),
    getHeroSlides(),
    getCategories(),
    getFeaturedProducts()
  ])

  const hero = slides[0]

  return (
    <>
      <section className="hero-section hero-section-premium">
        <div className="container hero-layout">
          <div className="hero-copy panel panel-soft premium-hero-copy">
            <div className="hero-badge-row">
              <span className="hero-chip hero-chip-solid">
                <Sparkles size={14} />
                Premium Fragrance Store
              </span>
              <span className="hero-chip">Black &amp; Gold Luxury Theme</span>
            </div>

            <p className="eyebrow">{hero.eyebrow}</p>
            <h1>{hero.title}</h1>
            <p className="hero-description">{hero.subtitle}</p>

            <div className="hero-actions">
              <Link href={hero.ctaHref} className="primary-button">
                {hero.ctaLabel}
              </Link>
              <Link href="/collections/unisex" className="secondary-button">
                Discover Signatures
              </Link>
            </div>

            <div className="hero-inline-stats hero-inline-stats-luxury">
              <div className="mini-stat">
                <span>Payments</span>
                <strong>{Object.values(paymentMethodLabels).join(' / ')}</strong>
              </div>
              <div className="mini-stat">
                <span>Order Support</span>
                <strong>{settings.whatsapp}</strong>
              </div>
              <div className="mini-stat">
                <span>Shipping</span>
                <strong>FREE</strong>
              </div>
            </div>
          </div>

          <div className="hero-visual panel hero-visual-premium">
            <div
              className="hero-image"
              style={{ backgroundImage: `linear-gradient(180deg, rgba(5,5,6,0.12), rgba(5,5,6,0.65)), url(${hero.image})` }}
            />
            <div className="hero-glow hero-glow-1" />
            <div className="hero-glow hero-glow-2" />

            <div className="hero-floating-card hero-floating-card-top">
              <span>Luxury presentation</span>
              <strong>{settings.name}</strong>
            </div>

            <div className="hero-overlay-card hero-overlay-card-premium">
              <span>Signature experience</span>
              <strong>{settings.tagline}</strong>
              <p>{settings.description}</p>
            </div>
          </div>
        </div>

        <div className="container hero-trust-strip">
          {trustItems.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="trust-item panel panel-soft">
                <div className="trust-icon">
                  <Icon size={18} />
                </div>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Collections"
            title="Shop by collection"
            description="A cleaner, richer storefront structure for men, women, and unisex signatures."
            action={
              <Link href="/shop" className="text-link">
                View all products
              </Link>
            }
          />
          <div className="collection-grid">
            {categories.map((category) => (
              <CollectionCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeading
            eyebrow="Featured"
            title="Top picks from Kila Fragrances"
            description="Modern product cards, stronger spacing, luxury overlays, and a more polished visual rhythm across the store."
          />
          <div className="product-grid-list">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container value-grid value-grid-premium">
          <div className="panel feature-showcase">
            <p className="eyebrow">Store experience</p>
            <h2>A sharper storefront that feels more premium from the first second.</h2>
            <p className="section-description">
              The refreshed design focuses on luxury contrast, smoother cards, stronger hierarchy, and elegant blocks
              that make products feel more valuable.
            </p>
            <div className="feature-points">
              <div className="feature-point">
                <Sparkles size={18} />
                <span>Premium hero with layered visuals</span>
              </div>
              <div className="feature-point">
                <BadgeDollarSign size={18} />
                <span>Better product focus and cleaner pricing</span>
              </div>
              <div className="feature-point">
                <MessageCircleMore size={18} />
                <span>Direct WhatsApp-first ordering journey</span>
              </div>
            </div>
          </div>

          <div className="feature-list feature-list-premium">
            <div className="panel feature-card-premium">
              <h3>Elegant product pages</h3>
              <p>More premium product emphasis, improved imagery framing, and richer card composition.</p>
            </div>
            <div className="panel feature-card-premium">
              <h3>Manual local payments</h3>
              <p>
                {Object.values(paymentMethodLabels).join(' • ')} with a single payment number: {settings.paymentPhone}
              </p>
            </div>
            <div className="panel feature-card-premium">
              <h3>Free shipping message</h3>
              <p>The shopping flow now clearly communicates free shipping inside the cart and checkout summary.</p>
            </div>
            <div className="panel feature-card-premium">
              <h3>Admin-ready structure</h3>
              <p>Still keeps the practical store/admin setup while making the customer side look more premium.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section luxury-banner-section">
        <div className="container">
          <div className="luxury-banner panel">
            <div>
              <p className="eyebrow">Ready to sell better</p>
              <h2>Luxury styling, stronger presentation, and a smoother first impression.</h2>
              <p className="section-description">
                The refreshed store keeps your existing structure, but gives it a more polished premium-commerce feel.
              </p>
            </div>
            <div className="luxury-banner-actions">
              <Link href="/shop" className="primary-button">Start shopping</Link>
              <a
                href={`https://wa.me/2${settings.whatsapp}?text=Hello%20Kila%20Fragrances,%20I%20want%20to%20place%20an%20order.`}
                target="_blank"
                rel="noreferrer"
                className="secondary-button"
              >
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
