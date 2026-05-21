import { TeamDisplay } from "../../components/TeamDisplayContainer/TeamDisplay.jsx"

import styles from "./Footer.module.css"

export const Footer = () => {
  return (
    <footer className={`content-grid min-rows ${styles.layout__footer}`}>
      <section className={`fullwidth content-grid ${styles.footer__teamSection}`}>
        <h4>Nuestro equipo</h4>
        <TeamDisplay />
      </section>

      <section className={styles.footer__extraSection}>
        <small>&copy; Fulgor. Todos los derechos reservados.</small>
      </section>
    </footer>
  )
}