import styles from "./ProfileCard.module.css"

export const ProfileCard = ({ foto, nombre, email, cargo }) => {
  return (
    <article className={styles.profileCard}>
      <header>
        <img src={foto} alt={`Perfil de ${nombre}`} className={styles.photo} />
      </header>

      <footer>
        <small className={styles.position}>{cargo}</small>
        <h5 className={styles.name}>{nombre}</h5>
        <p className={styles.email}>{email}</p>
      </footer>
    </article>
  )
}