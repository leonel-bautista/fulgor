import { ProfileCard } from "../ProfileCard/ProfileCard.jsx"

import styles from "./ProfileCardsList.module.css"

export const ProfileCardsList = ({ list, loading, error }) => {
  const cardItems = list?.map((profile, i) =>
    <li key={i} className={styles.list__item}>
      <ProfileCard {...profile} />
    </li>
  )
  const listContent = !error ? cardItems : <div data-alert="error">{error}</div>

  return (
    <ul className={styles.cardsList}>
      {loading ? <p>Cargando perfiles...</p> : listContent}
    </ul>
  )
}