'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { X, Minus, Plus, ShoppingBag, Truck } from 'lucide-react'
import Button from './ui/Button'
import { useCartStore } from '@/store/cart'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, getTotal, getItemCount } = useCartStore()

  const subtotal = getTotal()
  const itemCount = getItemCount()
  const freeShippingThreshold = 100
  const shippingProgress = Math.min((subtotal / freeShippingThreshold) * 100, 100)
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - subtotal)

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      window.addEventListener('keydown', handleEsc)
    }
    return () => window.removeEventListener('keydown', handleEsc)
  }, [isOpen, onClose])

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full md:w-[480px] bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-6 h-6" />
              <h2 className="text-2xl font-bold">
                Shopping Cart
                {itemCount > 0 && (
                  <span className="text-gray-500 text-lg ml-2">({itemCount})</span>
                )}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 transition-colors rounded-full"
              aria-label="Close cart"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          {itemCount > 0 && subtotal < freeShippingThreshold && (
            <div className="p-6 bg-off-white border-b border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <Truck className="w-5 h-5 text-gold" />
                <p className="text-sm font-semibold">
                  {amountToFreeShipping > 0 ? (
                    <>
                      Add <span className="text-gold">${amountToFreeShipping.toFixed(2)}</span> more for FREE shipping!
                    </>
                  ) : (
                    <span className="text-success">You qualify for FREE shipping! 🎉</span>
                  )}
                </p>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gold h-full transition-all duration-500"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <ShoppingBag className="w-24 h-24 text-gray-300 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Your cart is empty</h3>
                <p className="text-gray-600 mb-6">
                  Add some products to get started
                </p>
                <Button variant="primary" onClick={onClose}>
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {items.map((item) => (
                  <div key={`${item.id}-${item.variant}`} className="flex gap-4">
                    {/* Product Image */}
                    <div className="relative w-24 h-24 bg-gray-100 flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg mb-1 truncate">
                        {item.name}
                      </h3>
                      {item.variant && (
                        <p className="text-sm text-gray-600 mb-2">
                          Color: {item.variant}
                        </p>
                      )}
                      <p className="text-lg font-bold mb-3">
                        ${item.price.toFixed(2)}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center border-2 border-black">
                          <button
                            onClick={() => updateQuantity(item.id, item.variant || '', Math.max(1, item.quantity - 1))}
                            className="p-2 hover:bg-gray-100 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-4 py-2 font-semibold min-w-[50px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.variant || '', item.quantity + 1)}
                            className="p-2 hover:bg-gray-100 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.id, item.variant || '')}
                          className="text-sm text-error hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Item Total */}
                    <div className="text-right">
                      <p className="font-bold text-lg">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-gray-200 p-6 bg-off-white">
              {/* Subtotal */}
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold">Subtotal</span>
                <span className="text-2xl font-bold">${subtotal.toFixed(2)}</span>
              </div>

              {/* Shipping Info */}
              <p className="text-sm text-gray-600 mb-6 text-center">
                Shipping and taxes calculated at checkout
              </p>

              {/* Checkout Button */}
              <Button
                variant="primary"
                onClick={() => {
                  window.location.href = '/checkout'
                }}
                className="w-full mb-3 text-lg py-4"
              >
                Proceed to Checkout
              </Button>

              {/* Continue Shopping */}
              <button
                onClick={onClose}
                className="w-full text-center text-sm text-gray-600 hover:text-black transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
