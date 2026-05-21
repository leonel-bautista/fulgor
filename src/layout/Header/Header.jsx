import { Link } from "react-router-dom"

import styles from "./Header.module.css"

export const Header = () => {
  return (
    <header className={`content-grid ${styles.layout__header}`}>
      <nav>
        <div className={styles.logoContainer}>
          <Link to="/" className={`${styles.nav__link} ${styles.homeLink}`}>
            <img src="/src/assets/vite.svg" alt="Logo de Fulgor" className={styles.header__logo} />
            <span>Fulgor</span>
          </Link>
        </div>

        <ul className={`${styles.nav__list} ${styles.pagesList}`}>
          <li>
            <Link to="/" className={styles.nav__link}>Inicio</Link>
          </li>
          <li>
            <Link to="/productos" className={styles.nav__link}>Productos</Link>
          </li>
        </ul>

        <ul className={`${styles.nav__list} ${styles.actionsList}`}>
          <li>
            <Link to="/crear/producto" className={`${styles.nav__link} ${styles.addProductLink}`}>Agregar producto</Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}