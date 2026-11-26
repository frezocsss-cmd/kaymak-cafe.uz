import { Link } from 'react-router-dom'
import { FiArrowUpRight, FiPlus } from 'react-icons/fi'
import { formatPrice } from '../data/products'

export default function ProductCard({ product, index = 0, compact = false }) {
  if (compact) {
    return (
      <article className="catalog-card flex h-full w-full min-w-0 max-w-full flex-col overflow-hidden rounded-[14px] bg-[var(--bg-3)] p-2">
        <span className="catalog-badge mb-1.5 inline-flex max-w-full self-start truncate rounded-full bg-[var(--accent)] px-2 py-[3px] text-[8px] font-bold uppercase tracking-[0.08em] text-[#150e09]">
          {product.tag || 'KAYMAK'}
        </span>

        <Link
          to={`/menu/${product.id}`}
          className="catalog-image flex h-[104px] w-full min-w-0 items-center justify-center overflow-hidden rounded-lg bg-[var(--bg-2)]"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="max-h-full max-w-full object-contain object-center"
          />
        </Link>

        <h3 className="catalog-name mt-2 text-[11px] font-semibold leading-[1.25] text-[var(--cream)] md:text-xs">
          <Link to={`/menu/${product.id}`}>{product.name}</Link>
        </h3>

        <p className="catalog-price mt-1 text-[13px] font-bold text-[var(--cream)]">{formatPrice(product.price)}</p>

        <Link
          to={`/booking?item=${product.id}`}
          className="catalog-add mt-auto flex w-full items-center justify-center gap-1 rounded-[10px] bg-[var(--accent)] px-2 py-[8px] text-[11px] font-bold uppercase tracking-[0.08em] text-[#150e09] transition hover:bg-[var(--accent-soft)] active:scale-[0.98]"
          aria-label={`Add ${product.name} to order`}
        >
          <FiPlus className="text-[13px]" />
          ADD TO CART
        </Link>
      </article>
    )
  }

  return (
    <article className="product-card">
      <Link to={`/menu/${product.id}`} className="product-image" aria-label={`View ${product.name}`}>
        <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
        <span className="product-image-shade" />
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <span className="product-view"><FiArrowUpRight /></span>
      </Link>

      <div className="product-info">
        <div className="product-info-top">
          <span className="food-category">{product.category}</span>
          <span className="product-number">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <h3><Link to={`/menu/${product.id}`}>{product.name}</Link></h3>
        <p>{product.description}</p>
        <div className="product-bottom">
          <strong>{formatPrice(product.price)}</strong>
          <Link to={`/menu/${product.id}`} className="product-detail-link">DETAILS <FiArrowUpRight /></Link>
        </div>
      </div>
    </article>
  )
}
