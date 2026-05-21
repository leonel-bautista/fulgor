import styles from "./AddToCartButton.module.css"

export const AddToCartButton = ({ amount, className }) => {
  const handleClick = () => {
    const alertText = +amount == 1
      ? `Se ha agregado ${amount} unidad al carrito!`
      : `Se han agregado ${amount} unidades al carrito!`;
    alert(alertText);
  }

  return (
    <button
      type="button"
      className={`${styles.addToCartButton} ${className}`}
      onClick={handleClick}
    >
      Agregar al carrito
    </button>
  )
}