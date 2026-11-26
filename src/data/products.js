export const categories = ['Burgers', 'Combos', 'Snacks', 'Drinks']

export const products = [
  {
    id: 'signature-smash',
    name: 'Kaymak Signature Smash',
    category: 'Burgers',
    price: 59000,
    tag: 'Bestseller',
    image: '/images/burger-signature.jpg',
    description: 'A smashed beef patty with caramelised onion, aged cheddar and our house sauce, served on a toasted brioche bun.',
    ingredients: ['180g smashed beef', 'Toasted brioche bun', 'Aged cheddar', 'Caramelised onion', 'Iceberg lettuce', 'Tomato', 'Kaymak house sauce'],
  },
  {
    id: 'double-stack',
    name: 'Double Stack',
    category: 'Burgers',
    price: 69000,
    tag: "Chef's choice",
    image: '/images/burger-double.jpg',
    description: 'Two juicy smashed patties, crispy bacon and melted cheddar stacked high with smoky mayo and fresh greens.',
    ingredients: ['2 × 160g beef patties', 'Crispy bacon', 'Double cheddar', 'Smoky mayo', 'Lettuce', 'Tomato', 'Sesame bun'],
  },
  {
    id: 'bacon-lab',
    name: 'Bacon Lab',
    category: 'Burgers',
    price: 64000,
    tag: 'Popular',
    image: '/images/burger-bacon.jpg',
    description: 'Slow-cooked beef, thick-cut bacon, melted cheese and pickles — rich, smoky and unapologetically bold.',
    ingredients: ['200g beef patty', 'Thick-cut bacon', 'Melted cheddar', 'Pickles', 'Red onion', 'Burger sauce', 'Brioche bun'],
  },
  {
    id: 'sunrise-burger',
    name: 'Sunrise Burger',
    category: 'Burgers',
    price: 62000,
    tag: '',
    image: '/images/burger-egg.jpg',
    description: 'A golden fried egg, crispy bacon and molten cheese over a perfectly seared patty. Breakfast, upgraded.',
    ingredients: ['180g beef patty', 'Fried egg', 'Crispy bacon', 'Melted cheese', 'Lettuce', 'House mayo', 'Toasted bun'],
  },
  {
    id: 'classic-smash',
    name: 'Classic Smash',
    category: 'Burgers',
    price: 54000,
    tag: '',
    image: '/images/burger-classic.jpg',
    description: 'The essentials done properly: a thin, crisp-edged patty, fresh lettuce, tomato and our signature sauce.',
    ingredients: ['160g smashed beef', 'Sesame seed bun', 'Iceberg lettuce', 'Tomato', 'House sauce', 'Pickles'],
  },
  {
    id: 'red-onion-crunch',
    name: 'Red Onion Crunch',
    category: 'Burgers',
    price: 58000,
    tag: '',
    image: '/images/burger-onion.jpg',
    description: 'Double beef, sharp red onion, ripe tomato and crisp lettuce for a clean, bright, deeply savoury bite.',
    ingredients: ['2 × 140g beef patties', 'Red onion', 'Tomato', 'Lettuce', 'Cheddar', 'Mustard mayo', 'Brioche bun'],
  },
  {
    id: 'signature-combo',
    name: 'Signature Combo',
    category: 'Combos',
    price: 89000,
    tag: 'Best value',
    image: '/images/combo-fries.jpg',
    description: 'Our signature burger with golden fries and a chilled drink — everything you came for, in one plate.',
    ingredients: ['Signature smash burger', 'Golden fries', 'House sauce', 'Soft drink', 'Pickles'],
  },
  {
    id: 'double-deal',
    name: 'Double Deal',
    category: 'Combos',
    price: 99000,
    tag: '',
    image: '/images/burger-wedges.jpg',
    description: 'A double patty burger with crispy potato wedges and a dipping sauce. Built for a serious appetite.',
    ingredients: ['Double smash burger', 'Potato wedges', 'Cheese sauce', 'Coleslaw', 'House sauce'],
  },
  {
    id: 'truffle-fries',
    name: 'Truffle Fries',
    category: 'Snacks',
    price: 32000,
    tag: '',
    image: '/images/snack-fries.jpg',
    description: 'Golden, hand-cut fries with a deep truffle aroma, parmesan and a little cracked black pepper.',
    ingredients: ['Hand-cut potatoes', 'Truffle oil', 'Parmesan', 'Parsley', 'Black pepper'],
  },
  {
    id: 'spicy-wings',
    name: 'Spicy Wings',
    category: 'Snacks',
    price: 42000,
    tag: 'Spicy',
    image: '/images/snack-wings.jpg',
    description: 'Sticky, fiery chicken wings with toasted sesame and fresh herbs. Made for sharing — or not.',
    ingredients: ['Chicken wings', 'Chilli glaze', 'Sesame', 'Spring onion', 'Lime'],
  },
  {
    id: 'cold-brew',
    name: 'Cold Brew',
    category: 'Drinks',
    price: 24000,
    tag: '',
    image: '/images/drink-coffee.jpg',
    description: 'Slow-steeped cold brew over ice. Smooth, dark and refreshing from the first sip to the last.',
    ingredients: ['Cold brew coffee', 'Ice', 'Filtered water', 'Optional milk'],
  },
  {
    id: 'mint-lemonade',
    name: 'Mint Lemonade',
    category: 'Drinks',
    price: 22000,
    tag: 'Fresh',
    image: '/images/drink-lemonade.jpg',
    description: 'Freshly squeezed lemon, muddled mint and cold sparkling water. The perfect reset.',
    ingredients: ['Fresh lemon', 'Mint', 'Sparkling water', 'Ice', 'Cane syrup'],
  },
]

export const formatPrice = value => new Intl.NumberFormat('uz-UZ').format(value) + " so'm"

export const getProduct = id => products.find(product => product.id === id)

export const relatedProducts = (product, limit = 3) => {
  const sameCategory = products.filter(item => item.category === product.category && item.id !== product.id)
  const others = products.filter(item => item.category !== product.category)
  return [...sameCategory, ...others].slice(0, limit)
}
