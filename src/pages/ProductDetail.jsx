import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft, FiArrowUpRight, FiCheck } from 'react-icons/fi'
import { formatPrice, getProduct, relatedProducts } from '../data/products'
import ProductGrid from '../components/ProductGrid'
import ScrollReveal from '../components/ScrollReveal'

export default function ProductDetail() {
  const { id } = useParams()
  const product = getProduct(id)

  if (!product) {
    return (
      <section className="not-found product-missing">
        <span className="eyebrow"><i /> DISH NOT FOUND</span>
        <h1>That dish is<br /><em>off the menu.</em></h1>
        <p>We couldn’t find this product. Explore the full menu instead.</p>
        <Link to="/menu" className="arrow-link solid"><span className="arrow-link-label">BACK TO MENU</span><span className="arrow-link-icon">↗</span></Link>
      </section>
    )
  }

  const related = relatedProducts(product)

  return (
    <div className="page-shell product-page">
      <section className="product-detail section-pad">
        <div className="product-detail-media">
          <div className="detail-image">
            <img src={product.image} alt={product.name} />
            {product.tag && <span className="product-tag">{product.tag}</span>}
          </div>
          <div className="detail-thumbs">
            <span className="is-active"><img src={product.image} alt="" aria-hidden="true" /></span>
            <span><img src={related[0].image} alt="" aria-hidden="true" /></span>
            <span><img src={related[1].image} alt="" aria-hidden="true" /></span>
          </div>
        </div>

        <div className="product-detail-copy">
          <Link to="/menu" className="detail-back"><FiArrowLeft /> BACK TO MENU</Link>
          <span className="eyebrow"><i /> {product.category.toUpperCase()} / KAYMAK CAFE</span>
          <h1>{product.name}</h1>
          <p className="detail-description">{product.description}</p>

          <div className="detail-price-row">
            <strong>{formatPrice(product.price)}</strong>
            <span>Made fresh to order</span>
          </div>

          <div className="detail-ingredients">
            <span className="eyebrow">WHAT’S INSIDE</span>
            <ul>
              {product.ingredients.map(ingredient => (
                <li key={ingredient}><FiCheck /> {ingredient}</li>
              ))}
            </ul>
          </div>

          <Link to={`/booking?item=${product.id}`} className="arrow-link solid detail-order">
            <span className="arrow-link-label">ORDER / RESERVE</span>
            <span className="arrow-link-icon"><FiArrowUpRight /></span>
          </Link>
        </div>
      </section>

      <section className="section-pad related-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><i /> YOU MIGHT ALSO LIKE</span>
            <h2>KEEP<br /><em>EXPLORING.</em></h2>
          </div>
          <Link to="/menu" className="section-link">FULL MENU <FiArrowUpRight /></Link>
        </div>
        <ScrollReveal><ProductGrid items={related} /></ScrollReveal>
      </section>
    </div>
  )
}
