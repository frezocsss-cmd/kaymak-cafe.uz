import { useMemo, useState } from 'react'
import { FiSearch } from 'react-icons/fi'
import PageHero from '../components/PageHero'
import CategoryFilter from '../components/CategoryFilter'
import ProductGrid from '../components/ProductGrid'
import { categories, products } from '../data/products'

export default function Menu() {
  const [category, setCategory] = useState('Burgers')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => products.filter(product => {
    const inCategory = product.category === category
    const match = `${product.name} ${product.description} ${product.ingredients.join(' ')}`.toLowerCase().includes(query.toLowerCase())
    return inCategory && match
  }), [category, query])

  return (
    <div className="page-shell menu-page">
      <PageHero
        eyebrow="THE FULL MENU"
        lines={[['REAL FOOD.'], [{ text: 'REAL FLAVOUR.', className: 'title-accent' }]]}
        description="Burgers, combos, snacks and drinks — made fresh, plated properly, priced fairly."
        video="/videos/kitchen.mp4"
        poster="/images/burger-macro.jpg"
        index="02"
      />

      <section className="section-pad menu-section-list">
        <div className="menu-tools">
          <CategoryFilter active={category} onChange={setCategory} />
          <label className="search-box">
            <FiSearch />
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search dishes or ingredients..." aria-label="Search menu" />
          </label>
        </div>

        <div className="menu-count">
          <span>{categories.indexOf(category) + 1} / {categories.length} — {category.toUpperCase()}</span>
          <span>{String(filtered.length).padStart(2, '0')} DISHES</span>
        </div>

        {filtered.length ? (
          <ProductGrid items={filtered} />
        ) : (
          <div className="empty-state">Nothing matched that search. Try another dish or ingredient.</div>
        )}

        <p className="menu-note">* Prices shown are in UZS. Please confirm current availability with the restaurant.</p>
      </section>
    </div>
  )
}
