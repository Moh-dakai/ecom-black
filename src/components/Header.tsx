'use client'

import Link from 'next/link'
import { useCart } from '@/lib/CartContext'
import { useAuth } from '@/lib/AuthContext'

export default function Header() {
  const { cart } = useCart()
  const { user, signOut } = useAuth()

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0)

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-gray-900">
            EcomBlack
          </Link>
          <nav className="flex space-x-8 items-center">
            <Link href="/" className="text-gray-700 hover:text-gray-900">
              Home
            </Link>
            <Link href="/cart" className="text-gray-700 hover:text-gray-900 relative">
              Cart
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>
            {user && (
              <Link href="/admin" className="text-gray-700 hover:text-gray-900">
                Admin
              </Link>
            )}
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">Welcome, {user.email}</span>
                <button
                  onClick={handleSignOut}
                  className="text-gray-700 hover:text-gray-900 underline"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link href="/login" className="text-gray-700 hover:text-gray-900">
                Login
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}
