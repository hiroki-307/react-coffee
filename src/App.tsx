// App.tsx
//
// 【学習ポイント】これがアプリ全体の「司令塔」になるコンポーネントです。
// カート（cartItems）の状態をここで一括管理し、各コンポーネントには
// 「必要なデータ」と「データを変更するための関数」を props として渡しています。
// これを「state のリフトアップ（lifting state up）」と呼びます。
//
// 【TypeScript固有のポイント】
// useState<CartItem[]>([]) と書くことで、cartItems が常に
// 「CartItem の配列」であることが保証されます。
// setCartItems((prevItems) => ...) の prevItems にも自動的に CartItem[] という
// 型が推論されるため、prevItems.quantity のような存在しないプロパティへの
// アクセスはエディタ上で即エラーになります。
//
// 全体構成：
//   App
//   ├─ Header
//   ├─ Hero
//   ├─ MenuList（メニュー一覧。中で MenuItemCard を繰り返し描画）
//   ├─ Cart（注文内容の確認・数量変更）
//   ├─ OrderForm（お客様情報の入力・送信）
//   └─ Footer

import { useState } from 'react'
import Header from './components/Header.tsx'
import Hero from './components/Hero.tsx'
import MenuList from './components/MenuList.tsx'
import Cart from './components/Cart.tsx'
import OrderForm from './components/OrderForm.tsx'
import Footer from './components/Footer.tsx'
import { MENU_ITEMS, getCategories } from './menuData.ts'
import type { CartItem, CustomerInfo, MenuItem } from './types'
import './App.css'

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  function handleAddToCart(item: MenuItem) {
    setCartItems((prevItems) => {
      const existing = prevItems.find((cartItem) => cartItem.id === item.id)

      if (existing) {
        // state（配列）は直接書き換えず、新しい配列を作って置き換える。
        return prevItems.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        )
      }

      // 新規追加。スプレッド構文で MenuItem に quantity: 1 を加えた
      // CartItem 型のオブジェクトを作っている。
      return [...prevItems, { ...item, quantity: 1 }]
    })
  }

  function handleIncrease(id: string) {
    setCartItems((prevItems) =>
      prevItems.map((cartItem) =>
        cartItem.id === id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem,
      ),
    )
  }

  function handleDecrease(id: string) {
    setCartItems((prevItems) =>
      prevItems
        .map((cartItem) =>
          cartItem.id === id ? { ...cartItem, quantity: cartItem.quantity - 1 } : cartItem,
        )
        .filter((cartItem) => cartItem.quantity > 0),
    )
  }

  function handleRemove(id: string) {
    setCartItems((prevItems) => prevItems.filter((cartItem) => cartItem.id !== id))
  }

  function handleSubmitOrder(customerInfo: CustomerInfo) {
    console.log('注文内容:', { customerInfo, cartItems })
  }

  const categories = getCategories()

  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <MenuList items={MENU_ITEMS} categories={categories} onAdd={handleAddToCart} />
        <Cart
          cartItems={cartItems}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onRemove={handleRemove}
        />
        <OrderForm hasItemsInCart={cartItems.length > 0} onSubmitOrder={handleSubmitOrder} />
      </main>
      <Footer />
    </div>
  )
}

export default App