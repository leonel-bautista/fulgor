import styles from "./CounterMenu.module.css"

export const CounterMenu = ({ currentAmount, min, max, onChange }) => {
  const increaseAmount = () => {
    currentAmount < max && onChange(+currentAmount + 1);
  }

  const decreaseAmount = () => {
    currentAmount > min && onChange(+currentAmount - 1);
  }

  const handleInputChange = (e) => {
    onChange(+(e.target.value));
  }

  return (
    <menu className={styles.counterMenu}>
      <li>
        <button type="button" onClick={decreaseAmount}>-</button>
      </li>
      <li>
        <input
          type="number"
          inputMode="numeric"
          value={currentAmount}
          onChange={handleInputChange} />
      </li>
      <li>
        <button type="button" onClick={increaseAmount}>+</button>
      </li>
    </menu>
  )
}