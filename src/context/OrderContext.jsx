import { createContext, useContext, useState } from 'react'
import { api } from '../services/api'
const OrderContext = createContext(null)
const key = 'finariok_cart_v3'
function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (
      Array.isArray(saved?.items) &&
      saved.items.every(
        (i) => i?.id && Number.isInteger(i.quantity) && i.quantity > 0,
      )
    )
      return saved
  } catch {}
  return { items: [], requestId: crypto.randomUUID() }
}
export function OrderProvider({ children }) {
  const [cart, setCart] = useState(read)
  const [busy, setBusy] = useState(false)
  const order = cart.items
  function change(items) {
    const next = { items, requestId: crypto.randomUUID() }
    localStorage.setItem(key, JSON.stringify(next))
    setCart(next)
  }
  const count = order.reduce((n, i) => n + i.quantity, 0)
  const total =
    order.reduce((n, i) => n + Math.round(i.price * 100) * i.quantity, 0) / 100
  const remove = (id) => change(order.filter((i) => i.id !== id))
  const clearCart = () => change([])
  const setQuantity = (id, n) =>
    change(
      order.map((i) =>
        i.id === id
          ? {
              ...i,
              quantity: Math.min(i.stock, 99, Math.max(1, Math.trunc(n))),
            }
          : i,
      ),
    )
  function addItemToCart(product) {
    if (busy || !product.stock) return
    const item = order.find((i) => i.id === product.id)
    if (item) setQuantity(item.id, item.quantity + 1)
    else change([...order, { ...product, quantity: 1 }])
  }
  async function checkout(orderId) {
    const items = order.map((i) => ({
      id: i.id,
      title: i.name,
      quantity: i.quantity,
      unit_price: i.price,
      currency_id: 'ARS',
    }))
    const { init_point } = await api.post('/payments/create-preference', {
      orderId,
      items,
    })
    localStorage.setItem('lastOrder', orderId)
    clearCart()
    window.location.href = init_point
  }
  async function createOrder() {
    if (!count || busy) return
    setBusy(true)
    try {
      const items = order.map((i) => ({
        productId: i.id,
        quantity: i.quantity,
      }))
      const created = await api.post('/orders', {
        items,
        total,
        requestId: cart.requestId,
      })
      await checkout(created.id)
    } finally {
      setBusy(false)
    }
  }
  return (
    <OrderContext.Provider
      value={{
        order,
        count,
        total,
        busy,
        remove,
        setQuantity,
        clearCart,
        addItemToCart,
        createOrder,
        checkout,
      }}
    >
      {children}
    </OrderContext.Provider>
  )
}
export const useOrder = () => useContext(OrderContext)
