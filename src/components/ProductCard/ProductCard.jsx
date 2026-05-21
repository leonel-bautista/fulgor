import { Link } from "react-router-dom"

import { BookmarkButton } from "../BookmarkButton/BookmarkButton.jsx"
import { Rating } from "../Rating/Rating.jsx"

import styles from "./ProductCard.module.css"

export const ProductCard = ({ id, imagen, clasificacion = {}, nombre, precio }) => {
  const { nota } = clasificacion;

  return (
    <article className={styles.productCard}>
      <header>
        <img className={styles.image} src={imagen} alt={nombre} />
        <BookmarkButton className={styles.cardBookmarkButton} />
      </header>

      <footer>
        <Rating
          mark={nota}
        />

        <h5 className={styles.title}>
          <Link to={`/productos/${id}`} className={styles.card__link}>
            {nombre}
          </Link>
        </h5>

        <h4 className={styles.price}>$ {precio}</h4>
      </footer>
    </article>
  )
}