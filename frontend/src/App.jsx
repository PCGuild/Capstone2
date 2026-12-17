import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AuthProvider from './context/authProvider.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Brands from './pages/Brands.jsx';
import Cart from './pages/Cart.jsx';
import Categories from './pages/Categories.jsx';
import Home from './pages/Home.jsx';
import Messages from './pages/Messages.jsx';
import Account from './pages/Account.jsx';
import Shop from './pages/Shop.jsx';
import ProtectedRoute from './components/layout/ProtectedRoute.jsx';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Home />} />
            <Route path="/brands" element={<Brands />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/account" element={<Account />} />
            <Route path="/shop" element={<Shop />} />
          </Route>
        </Routes>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              borderRadius: '10px',
              background: '#fff',
              color: '#080a0d',
            },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  )
}


export default App
