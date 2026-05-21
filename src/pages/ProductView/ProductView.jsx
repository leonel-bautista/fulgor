import { ProductDetails } from "../../components/ProductViewContainer/ProductDetails.jsx"

import styles from "./ProductView.module.css"

export const ProductView = () => {
  return (
    <section id={styles.productInfo} className="fullwidth content-grid">
      <ProductDetails />
    </section>
  )
}