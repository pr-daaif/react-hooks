import { createContext, useContext } from 'react'
import { useCart } from '../hooks/useCart.js'

export const CartContext = createContext(null)

export function CartProvider({ children }) {
  const cart = useCart()
  return (
    <CartContext.Provider value={cart}>
      {children}
    </CartContext.Provider>
  )
}

// Hook de commodité — fourni par le professeur, ne pas modifier
export function useCartContext() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCartContext doit être utilisé dans un CartProvider')
  }
  return context
}
