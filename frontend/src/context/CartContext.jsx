import { createContext, useContext, useState, useEffect } from 'react'
import { cartAPI } from '../api'
import { useAuth } from './AuthContext'

const CartContext = createContext(null)

export function CartProvider({ children }) {
    const { isAuthenticated } = useAuth()
    const [cart, setCart] = useState(null)
    const [cartCount, setCartCount] = useState(0)

    const fetchCart = async () => {
        if (!isAuthenticated) { setCart(null); setCartCount(0); return }
        try {
            const res = await cartAPI.get()
            setCart(res.data)
            setCartCount(res.data.total_items || 0)
        } catch { setCart(null) }
    }

    useEffect(() => { fetchCart() }, [isAuthenticated])

    const addToCart = async (productId, quantity = 1) => {
        const res = await cartAPI.addItem(productId, quantity)
        setCart(res.data)
        setCartCount(res.data.total_items || 0)
        return res.data
    }

    const updateItem = async (itemId, quantity) => {
        const res = await cartAPI.updateItem(itemId, quantity)
        setCart(res.data)
        setCartCount(res.data.total_items || 0)
    }

    const removeItem = async (itemId) => {
        const res = await cartAPI.removeItem(itemId)
        setCart(res.data)
        setCartCount(res.data.total_items || 0)
    }

    const clearCart = async () => {
        await cartAPI.clear()
        setCart(null)
        setCartCount(0)
    }

    return (
        <CartContext.Provider value={{ cart, cartCount, fetchCart, addToCart, updateItem, removeItem, clearCart }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => useContext(CartContext)
