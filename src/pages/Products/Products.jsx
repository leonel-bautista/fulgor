import { ProductsList } from "../../components/ProductsContainer/ProductsList.jsx"

import styles from "./Products.module.css"

export const Products = () => {
  return (
    <section id={styles.products} className="fullwidth content-grid">
      <ProductsList />
    </section>
  )
}