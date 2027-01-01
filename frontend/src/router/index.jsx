import { createBrowserRouter } from 'react-router-dom'
import AdminLayout from '@/layouts/AdminLayout'
import MainLayout from '@/layouts/MainLayout'
import DashboardPage from '@/pages/admin/DashboardPage'
import FaqManagePage from '@/pages/admin/FaqManagePage'
import OrderManagePage from '@/pages/admin/OrderManagePage'
import ProductManagePage from '@/pages/admin/ProductManagePage'
import ReviewManagePage from '@/pages/admin/ReviewManagePage'
import UserManagePage from '@/pages/admin/UserManagePage'
import ForgotPasswordPage from '@/pages/auth/ForgotPasswordPage'
import LoginPage from '@/pages/auth/LoginPage'
import OAuthCallbackPage from '@/pages/auth/OAuthCallbackPage'
import RegisterPage from '@/pages/auth/RegisterPage'
import VerifyEmailPage from '@/pages/auth/VerifyEmailPage'
import CartPage from '@/pages/shop/CartPage'
import CheckoutPage from '@/pages/shop/CheckoutPage'
import HomePage from '@/pages/shop/HomePage'
import OrderHistoryPage from '@/pages/shop/OrderHistoryPage'
import ProductDetailPage from '@/pages/shop/ProductDetailPage'
import ProductListPage from '@/pages/shop/ProductListPage'
import ProfilePage from '@/pages/shop/ProfilePage'
import AdminGuard from './AdminGuard'
import AuthGuard from './AuthGuard'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'products', element: <ProductListPage /> },
      { path: 'products/:slug', element: <ProductDetailPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: 'checkout/success', element: <CheckoutPage /> },
      { path: 'checkout/cancel', element: <CheckoutPage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'verify-email', element: <VerifyEmailPage /> },
      { path: 'forgot-password', element: <ForgotPasswordPage /> },
      { path: 'reset-password', element: <ForgotPasswordPage /> },
      { path: 'oauth/callback', element: <OAuthCallbackPage /> },
      {
        element: <AuthGuard />,
        children: [
          { path: 'orders', element: <OrderHistoryPage /> },
          { path: 'profile', element: <ProfilePage /> },
        ],
      },
    ],
  },
  {
    path: '/admin',
    element: <AdminGuard />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: 'products', element: <ProductManagePage /> },
          { path: 'orders', element: <OrderManagePage /> },
          { path: 'users', element: <UserManagePage /> },
          { path: 'reviews', element: <ReviewManagePage /> },
          { path: 'faqs', element: <FaqManagePage /> },
        ],
      },
    ],
  },
])

export default router
