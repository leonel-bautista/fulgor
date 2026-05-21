import { Outlet } from "react-router-dom"

import { Header } from "./Header/Header.jsx"
import { Footer } from "./Footer/Footer.jsx"

export const Layout = ({ children }) => {
  return (
    <>
      <Header />
      <main className="content-grid min-rows">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}