import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

import { ProductCardDetails } from "../ProductCardDetails/ProductCardDetails.jsx"

export const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({})

  useEffect(() => {
    fetch("/data/productos.json")
      .then(res => {
        if (!res.ok) throw new Error("Hubo un problema al cargar el producto.");
        return res.json();
      })
      .then(data => {
        const searchedProduct = data.find(p => p.id === parseInt(id));
        setProduct(searchedProduct);
      })
      .catch(err => {
        console.error(err.message);
      })
  }, [])

  return (
    <ProductCardDetails {...product} />
  )
}