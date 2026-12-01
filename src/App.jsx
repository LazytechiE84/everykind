import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/header";
import Footer from "./components/footer";
import BottomNav from "./components/bottomnav";
import Toast from "./components/toast";
import Home from "./home";
import Product from "./product/product";
import Service from "./service/service";
import About from "./about/about";
import Contact from "./contact/contact";
import Cart from "./cart/cart";
import Favourites from "./favourites/favourites";

function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header />
      <div className="page" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Product />} />
          <Route path="/services" element={<Service />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/favourites" element={<Favourites />} />
        </Routes>
      </div>
      <Footer />
      <BottomNav />
      <Toast />
    </>
  );
}

export default App;