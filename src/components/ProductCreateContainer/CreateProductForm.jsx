import { useState } from "react"

import { ProductForm } from "../ProductForm/ProductForm.jsx"

export const CreateProductForm = ({ title }) => {
  const API_KEY = import.meta.env.VITE_IMGBB_API_KEY;

  const [product, setProduct] = useState({
    name: "",
    price: "",
    stock: "",
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      alert("Por favor, seleccione una imagen.");
      return;
    }

    const fd = new FormData();
    fd.append("image", image);

    try {
      setLoading(true)

      const imageRes = await fetch(`https://api.imgbb.com/1/upload?key=${API_KEY}`, {
        method: "POST",
        body: fd
      })
      const imageData = await imageRes.json();

      if (!imageData.success) throw new Error("Hubo un problema al subir la imagen. Vuelva a intentarlo.");

      const productSent = {
        ...product,
        image: imageData.data.url
      };

      console.log("Producto a enviar: ", productSent);
      alert("Producto enviado con éxito!");
    }
    catch (err) {
      setError(err.message);
    }
    finally {
      setLoading(false);
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setProduct(prevData => ({
      ...prevData,
      [name]: value
    }));
  }

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  }

  return (
    <ProductForm
      title={title}
      product={product}
      handleInputChange={handleInputChange}
      handleImageChange={handleImageChange}
      handleSubmit={handleSubmit}
      loading={loading}
      error={error}
    />
  )
}