import { useState, useEffect } from "react"

import { ProductCardsList } from "../ProductCardsList/ProductCardsList.jsx"

export const FeaturedList = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/data/productos.json")
      .then(res => {
        if (!res.ok) throw new Error("Hubo un problema al cargar los productos.");
        return res.json();
      })
      .then(data => {
        const featuredProducts = data.filter(producto => producto.clasificacion.nota >= 4);
        setFeatured(featuredProducts);
      })
      .catch(err => {
        setError(err.message);
        alert(error);
      })
      .finally(() => {
        setLoading(false);
      })
  }, [])

  return (
    <ProductCardsList
      carousel
      list={featured}
      loading={loading}
      error={error}
    />
  )
}