import { ProductCard } from "../ProductCard/ProductCard.jsx"

import styles from "./ProductCardsList.module.css"

export const ProductCardsList = ({ list, loading, error, carousel }) => {
  const cardItems = list?.map(card =>
    <li key={card.id} className={styles.list__item}>
      <ProductCard {...card} />
    </li>
  )
  const listContent = !error ? cardItems : <div data-alert="error">{error}</div>
  const listClasses = `${styles.cardsList} ${carousel ? styles.carousel : styles.list}`;

  return (
    <ul className={listClasses}>
      {loading ? <p>Cargando productos...</p> : listContent}
    </ul>
  )
}