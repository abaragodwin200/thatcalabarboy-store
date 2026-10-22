import { Routes, Route } from
  "react-router-dom";
import Home from "./pages/Home";
import Phones from "./pages/Phones";
import Laptops from "./pages/Laptops";
import Accessories from "./pages/Accessories";
import Gaming from "./pages/Gaming";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import LaptopDetails from "./pages/LaptopDetails";
import AccessoriesDetails from "./pages/AccessoriesDetails";
import GamingDetails from "./pages/GamingDetails";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import AdminOrders from "./pages/AdminOrders";
import SellGadget from "./pages/SellGadget";
import SwapGadget from "./pages/SwapGadget";
import AdminRequests from "./pages/AdminRequests";
import AdminLogin from "./pages/AdminLogin";
import ProtectedRoute from "./components/ProtectedRoute";



function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/phones" element={<Phones />} />
      <Route path="/laptops" element={<Laptops />} />
      <Route path="/accessories" element={<Accessories />} />
      <Route path="/gaming" element={<Gaming />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/phones/:id" element={<ProductDetails />} />
      <Route path="/laptops/:id" element={<LaptopDetails />} />
      <Route path="/accessories/:id" element={<AccessoriesDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/gaming/:id" element={<GamingDetails />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/order-success" element={<OrderSuccess />} />
      <Route path="/admin-orders" element={
        <ProtectedRoute>
          <AdminOrders />
        </ProtectedRoute>
      } />
      <Route path="/sell-gadget" element={<SellGadget />} />
      <Route path="/swap-gadget" element={<SwapGadget />} />
      <Route path="/admin-requests" element={
        <ProtectedRoute>
          <AdminRequests />
        </ProtectedRoute>} />
      <Route path="/admin-login" element={<AdminLogin />} />
    </Routes>
  );
}

export default App;