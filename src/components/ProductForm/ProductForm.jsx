import { useId } from "react"

import styles from "./ProductForm.module.css"

export const ProductForm = ({ title, product, handleInputChange, handleImageChange, handleSubmit, loading, error }) => {
  const { name, price, stock } = product;

  return (
    <form
      id={styles.productForm}
      onSubmit={handleSubmit}
    >
      {title && <h4>{title}</h4>}

      <fieldset>
        <div className={styles.inputContainer}>
          <label htmlFor="inputImage">Imágen</label>
          <input
            type="file"
            id="inputImage"
            name="image"
            onChange={handleImageChange}
          />
        </div>
        <div className={styles.inputContainer}>
          <label htmlFor="inputName">Nombre</label>
          <input
            type="text"
            id="inputName"
            name="name"
            placeholder="Ej: Teclado Mécanico"
            value={name}
            onChange={handleInputChange}
          />
        </div>
        <div className={styles.inputContainer}>
          <label htmlFor="inputPrice">Precio</label>
          <span className={styles.priceTag}>$</span>
          <input
            type="number"
            id="inputPrice"
            name="price"
            placeholder="Ej: 89300"
            value={price}
            onChange={handleInputChange}
          />
        </div>
        <div className={styles.inputContainer}>
          <label htmlFor="inputStock">Stock</label>
          <input
            type="number"
            id="inputStock"
            name="stock"
            placeholder="Ej: 5"
            value={stock}
            onChange={handleInputChange}
          />
        </div>
      </fieldset>

      <div className={styles.actionsContainer}>
        <button type="submit" disabled={loading}>
          {loading ? "Enviando..." : "Guardar"}
        </button>
      </div>

      {error && <div data-alert="error">{error}</div>}
    </form>
  )
}