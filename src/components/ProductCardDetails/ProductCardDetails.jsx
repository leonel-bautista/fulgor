import { useState } from "react"

import { AddToCartButton } from "../AddToCartButton/AddToCartButton.jsx"
import { BookmarkButton } from "../BookmarkButton/BookmarkButton.jsx"
import { CounterMenu } from "../CounterMenu/CounterMenu.jsx"
import { Rating } from "../Rating/Rating.jsx"

import styles from "./ProductCardDetails.module.css"

export const ProductCardDetails = ({ imagen, clasificacion = {}, nombre, precio, stock, descripcion }) => {
  const MIN_CART_AMOUNT = 1;
  const { nota, cantidad: cantidadNotas } = clasificacion;

  const [amountAdded, setAmountAdded] = useState(MIN_CART_AMOUNT);

  const stockAmountText = +stock == 1
    ? `(${stock} unidad disponible)`
    : `(${stock} unidades disponibles)`;

  const handleAmountChange = (num) => {
    setAmountAdded(amountAdded => num);
  }

  return (
    <article className={`narrow ${styles.cardInfo}`}>
      <section className={styles.card__asideSection}>
        <img className={styles.image} src={imagen} alt={nombre} />
        <BookmarkButton className={styles.cardBookmarkButton} />
      </section>

      <section className={styles.card__contentSection}>
        <header>
          <h5 className={styles.title}>{nombre}</h5>

          <Rating
            detailed
            mark={nota}
            amount={cantidadNotas}
          />

          <h4 className={styles.price}>$ {precio}</h4>
        </header>

        <footer>
          <span className={styles.stock}>{!+stock
            ? <>
              Sin stock disponible
            </>
            : <>
              Cantidad
              <small>{stockAmountText}</small>
            </>
          }</span>

          <CounterMenu
            currentAmount={amountAdded}
            min={MIN_CART_AMOUNT}
            max={stock}
            onChange={handleAmountChange}
          />

          <AddToCartButton amount={amountAdded} />
        </footer>
      </section>

      <section className={styles.card__extraSection}>
        <header>
          <h5>Sobre este producto</h5>
        </header>

        <footer>
          <p className={styles.description}>{descripcion}</p>
        </footer>
      </section>
    </article>
  )
}