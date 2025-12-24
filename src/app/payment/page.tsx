'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/lib/CartContext'

export default function PaymentPage() {
  const { cart, getTotalPrice, clearCart } = useCart()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (cart.length === 0) {
      router.push('/cart')
      return
    }

    // Load Paystack script
    const script = document.createElement('script')
    script.src = 'https://js.paystack.co/v1/inline.js'
    script.async = true
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [cart, router])

  const handlePayment = () => {
    setIsLoading(true)
    setError('')

    const total = getTotalPrice() + 5.00 + (getTotalPrice() * 0.08) // subtotal + shipping + tax

    const handler = (window as any).PaystackPop.setup({
      key: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY,
      email: 'customer@example.com', // Replace with actual customer email
      amount: Math.round(total * 100), // Paystack expects amount in kobo (multiply by 100)
      currency: 'NGN',
      ref: 'ref_' + Math.floor((Math.random() * 1000000000) + 1),
      callback: function(response: any) {
        // Payment successful
        alert('Payment successful! Reference: ' + response.reference)
        clearCart()
        router.push('/')
      },
      onClose: function() {
        setIsLoading(false)
        setError('Payment was cancelled.')
      }
    })

    handler.openIframe()
  }

  if (cart.length === 0) {
    return null
  }

  const subtotal = getTotalPrice()
  const shipping = 5.00
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Payment</h1>

      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>
        <div className="space-y-2 mb-6">
          {cart.map((item) => (
            <div key={item.product.id} className="flex justify-between items-center">
              <span className="text-gray-700">
                {item.product.name} x {item.quantity}
              </span>
              <span className="text-gray-900 font-medium">
                ${(item.product.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 pt-4 space-y-2 mb-6">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>${shipping.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xl font-semibold">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <button
          onClick={handlePayment}
          disabled={isLoading}
          className="w-full bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Processing...' : 'Pay with Paystack'}
        </button>
      </div>
    </div>
  )
}
