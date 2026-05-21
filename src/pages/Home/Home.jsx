import { FeaturedList } from "../../components/FeaturedContainer/FeaturedList.jsx"

import styles from "./Home.module.css"

export const Home = () => {
  return (
    <>
      <section id={styles.hero} className="fullwidth content-grid">
        <h1>Bienvenido a <span>Fulgor</span></h1>
        <p>Descubre lo que tenemos para ofrecer!</p>
      </section>

      <section id={styles.featured}>
        <h2>Productos destacados</h2>
        <FeaturedList />
      </section>
    </>
  )
}