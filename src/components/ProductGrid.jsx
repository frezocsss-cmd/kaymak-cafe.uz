import { useLocation } from 'react-router-dom'
import ProductCard from './ProductCard'
import ScrollReveal from './ScrollReveal'

export default function ProductGrid({ items, className = '' }) {
  const { pathname } = useLocation()
  const compact = pathname === '/menu'

  const gridClass = compact
    ? `product-grid catalog-grid grid grid-cols-2 gap-[6px] md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 ${className}`
    : `product-grid ${className}`

  return (
    <div className={gridClass}>
      {items.map((product, index) => (
        <ScrollReveal
          key={product.id}
          className={compact ? 'catalog-cell' : ''}
          delay={(index % (compact ? 2 : 3)) * 70}
        >
          <ProductCard product={product} index={index} compact={compact} />
        </ScrollReveal>
      ))}
    </div>
  )
}
