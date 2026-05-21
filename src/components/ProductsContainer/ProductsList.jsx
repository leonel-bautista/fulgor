import { useState, useEffect } from "react"

import { ProductCardsList } from "../ProductCardsList/ProductCardsList.jsx"

export const ProductsList = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch("/data/productos.json")
      .then(res => {
        if (!res.ok) throw new Error("Hubo un problema al cargar los productos.");
        return res.json();
      })
      .then(data => {
        setProducts(data);
      })
      .catch(err => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      })
  }, [])

  return (
    <ProductCardsList
      list={products}
      loading={loading}
      error={error}
    />
  )
}