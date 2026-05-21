import { useState } from "react"

import styles from "./BookmarkButton.module.css"

export const BookmarkButton = ({ className }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);

  const dataBookmarked = isBookmarked && "data-bookmarked";

  const handleClick = () => {
    setIsBookmarked(!isBookmarked);
  }

  return (
    <button
      type="button"
      className={`${styles.bookmarkButton} ${className}`}
      onClick={handleClick}
      data-bookmarked={isBookmarked}
    >
        <svg><use href="/src/assets/heart.svg"></use></svg>
    </button>
  )
}