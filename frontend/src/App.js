import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import ProductListPage from './pages/ProductsListPage'
import ProductDetailsPage from './pages/ProductDetailsPage'
import CheckoutPage from './pages/CheckoutPage'
import NavBar from './components/Navbar'
import PaymentStatus from './components/PaymentStatus'
import Login from './pages/LoginPage'
import Register from './pages/RegisterPage'
import CardUpdatePage from './pages/CardUpdatePage'
import CardDetailsPage from './pages/CardDetailsPage'
import AccountPage from './pages/AccountPage'
import AccountUpdatePage from './pages/AccountUpdatePage'
import DeleteUserAccountPage from './pages/DeleteUserAccountPage'
import AllAddressesOfUserPage from './pages/AllAddressesOfUserPage'
import AddressUpdatePage from './pages/AddressUpdatePage'
import OrdersListPage from './pages/OrdersListPage'
import ProductCreatePage from './pages/ProductCreatePage'
import ProductUpdatePage from './pages/ProductUpdatePage'
import NotFound from './pages/NotFoundPage'


const App = () => {

  return (
    <div>
      <Router>
        <NavBar />
        <div className="container mt-4">
          <Routes>
            <Route path="/" element={<ProductListPage />} />
            <Route path="/new-product/" element={<ProductCreatePage />} />
            <Route path="/product/:id/" element={<ProductDetailsPage />} />
            <Route path="/product-update/:id/" element={<ProductUpdatePage />} />
            <Route path="/product/:id/checkout/" element={<CheckoutPage />} />
            <Route path="/payment-status" element={<PaymentStatus />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/account/update/" element={<AccountUpdatePage />} />
            <Route path="/account/delete/" element={<DeleteUserAccountPage />} />
            <Route path="/stripe-card-details" element={<CardDetailsPage />} />
            <Route path="/stripe-card-update" element={<CardUpdatePage />} />
            <Route path="/all-addresses/" element={<AllAddressesOfUserPage />} />
            <Route path="/all-addresses/:id/" element={<AddressUpdatePage />} />
            <Route path="/all-orders/" element={<OrdersListPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </Router>
    </div >
  )
}

export default App
