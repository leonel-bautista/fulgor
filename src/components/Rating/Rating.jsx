import styles from "./Rating.module.css"

export const Rating = ({ detailed, mark, length = 5, amount = "", className }) => {
  const starRating = Array.from({ length }, (_, i) => {
    const ratingCount = i + 1;
    return mark >= ratingCount ? "★" : "☆";
  })

  return (
    <small className={`${styles.starRating} ${className}`}>
      {detailed && <span className={styles.ratingMark}>{mark}</span>}

      <span className={styles.ratingStars}>{starRating.join(" ")}</span>

      {detailed && <span className={styles.ratingAmount}>({amount})</span>}
    </small>
  )
}