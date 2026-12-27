import { Routes, Route } from "react-router-dom"
import UnprotectedRoutes from "./UnprotectedRoutes"
import AuthenticatedRoute from "./AuthenticatedRoute"
import BuyerRoutes from "./BuyerRoutes"
import Login from "../pages/Login"
import Signup from "../pages/Signup"
import Home from "../pages/Home"
import Brands from "../pages/Brands"
import Cart from "../pages/Cart"
import Categories from "../pages/Categories"
import Messages from "../pages/Messages"
import Account from "../pages/Account"
import Shop from "../pages/Shop"
import SellerRegistration from "../pages/seller/SellerRegistration"
import SellerRoutes, { SellerDashboard, SellerSection } from "./SellerRoutes"

function AppRoutes() {
  return (
  // Keep route guards waiting until the initial session check completes.
    <Routes>
      <Route element={<UnprotectedRoutes />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>
      <Route element={<BuyerRoutes />}>
        <Route path="/" element={<Home />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/account" element={<Account />} />
        <Route path="/shop" element={<Shop />} />
      </Route>
      <Route element={<AuthenticatedRoute />}>
        <Route path="/seller/application" element={<SellerRegistration />} />
      </Route>
      <Route element={<SellerRoutes />}>
        <Route path="/seller" element={<SellerDashboard />} />
        <Route path="/seller/:section" element={<SellerSection />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
