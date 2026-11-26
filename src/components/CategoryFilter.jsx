import { categories } from '../data/products'

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="category-tabs" role="group" aria-label="Product categories">
      {categories.map(category => (
        <button
          key={category}
          type="button"
          className={active === category ? 'active' : ''}
          onClick={() => onChange(category)}
          aria-pressed={active === category}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
