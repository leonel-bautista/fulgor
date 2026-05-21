import { CreateProductForm } from "../../components/ProductCreateContainer/CreateProductForm.jsx"
import styles from "./ProductCreate.module.css"

export const ProductCreate = () => {
  return (
    <section id={styles.createForm} className="fullwidth content-grid">
      <CreateProductForm title="Agregar un producto" />
    </section>
  )
}