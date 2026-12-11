import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/HomePage";
import About from "./pages/AboutPage";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Journal from "./pages/Journal";
import Post from "./pages/Post";
import Contact from "./pages/ContactPage";
import Cart from "./pages/Cart";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:slug" element={<ProductDetail />} />
        <Route path="journal" element={<Journal />} />
        <Route path="journal/:slug" element={<Post />} />
        <Route path="contact" element={<Contact />} />
        <Route path="cart" element={<Cart />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
