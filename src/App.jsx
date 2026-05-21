import { Routes, Route } from "react-router-dom"

import { Layout } from "./layout/Layout.jsx"
import { Home as HomePage } from "./pages/Home/Home.jsx"
import { Products as ProductsPage } from "./pages/Products/Products.jsx"
import { ProductCreate as ProductCreatePage } from "./pages/ProductCreate/ProductCreate.jsx"
import { ProductView as ProductViewPage } from "./pages/ProductView/ProductView.jsx"

import "./App.css"

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/productos" element={<ProductsPage />} />
        <Route path="/productos/:id" element={<ProductViewPage />} />
        <Route path="/crear/producto" element={<ProductCreatePage />} />
      </Route>
    </Routes>
  )
}

export default App