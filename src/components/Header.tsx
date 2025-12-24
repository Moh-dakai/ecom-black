'use client'

import Link from 'next/link'
import { useCart } from '@/lib/CartContext'
import { useAuth } from '@/lib/AuthContext'

export default function Header() {
  const { cart } = useCart()
  const { user, signOut, loading } = useAuth()

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0)

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link
            href="/"
            className="text-3xl font-bold text-white hover:text-blue-100 transition-colors duration-200"
          >
            EcomBlack
          </Link>

          {/* Navigation */}
          <nav className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8 items-center">
            <Link
              href="/"
              className="text-white hover:text-blue-100 transition-colors duration-200 font-medium"
            >
              Home
            </Link>

            <Link
              href="/cart"
              className="text-white hover:text-blue-100 transition-colors duration-200 font-medium relative"
            >
              <svg
                className="w-6 h-6 inline mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13v8a2 2 0 002 2h10a2 2 0 002-2v-3"
                />
              </svg>
              Cart
              {cartItemCount > 0 && (
                <span className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full text-xs w-6 h-6 flex items-center justify-center font-bold animate-pulse">
                  {cartItemCount}
                </span>
              )}
            </Link>

            {/* Admin button */}
            {!loading && user?.is_admin && (
              <Link
                href="/admin"
                className="text-white hover:text-blue-100 transition-colors duration-200 font-medium"
              >
                Admin
              </Link>
            )}

            {/* Login / User info */}
            {user ? (
              <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4">
                <span className="text-white font-medium text-center md:text-left">
                  Welcome, {user.email}
                </span>
                <button
                  onClick={handleSignOut}
                  className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors duration-200 font-medium w-full md:w-auto"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors duration-200 font-medium"
              >
                Login
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}
