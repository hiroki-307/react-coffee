// components/Cart.tsx
//
// 【学習ポイント】
// 1. 「state のリフトアップ（lifting state up）」
//    カートの中身そのもの（cartItems）は App.tsx が持っていて、
//    Cart はそれを props として受け取り、変更用の関数も props 経由で呼んでいます。
// 2. reduce を使った合計金額の計算。
//
// 【TypeScript固有のポイント】
// onIncrease / onDecrease / onRemove はすべて「商品の id（string）を受け取り、
// 何も返さない（void）関数」という同じ形をしています。
// この「id: string を渡すと操作される」という契約が型として明文化されているので、
// 誤って item オブジェクトそのものを渡してしまうようなミスを防げます。

import type { CartItem } from '../types'

interface CartProps {
  cartItems: CartItem[]
  onIncrease: (id: string) => void
  onDecrease: (id: string) => void
  onRemove: (id: string) => void
}

function Cart({ cartItems, onIncrease, onDecrease, onRemove }: CartProps) {
  const totalPrice = cartItems.reduce(
    (sum, cartItem) => sum + cartItem.price * cartItem.quantity,
    0,
  )
  const totalCount = cartItems.reduce((sum, cartItem) => sum + cartItem.quantity, 0)

  return (
    <section id="order" className="cart">
      <h2 className="section-title">注文内容</h2>

      {cartItems.length === 0 ? (
        <p className="cart__empty">
          まだ何も注文されていません。メニューから気になる一品を選んでみてください。
        </p>
      ) : (
        <>
          <ul className="cart__list">
            {cartItems.map((cartItem) => (
              <li key={cartItem.id} className="cart__row">
                <div className="cart__row-info">
                  <p className="cart__row-name">{cartItem.name}</p>
                  <p className="cart__row-unit">¥{cartItem.price.toLocaleString()} / 1点</p>
                </div>

                <div className="cart__row-controls">
                  <button
                    type="button"
                    className="cart__qty-btn"
                    onClick={() => onDecrease(cartItem.id)}
                    aria-label={`${cartItem.name}を1つ減らす`}
                  >
                    −
                  </button>
                  <span className="cart__qty-value">{cartItem.quantity}</span>
                  <button
                    type="button"
                    className="cart__qty-btn"
                    onClick={() => onIncrease(cartItem.id)}
                    aria-label={`${cartItem.name}を1つ増やす`}
                  >
                    ＋
                  </button>
                </div>

                <p className="cart__row-subtotal">
                  ¥{(cartItem.price * cartItem.quantity).toLocaleString()}
                </p>

                <button
                  type="button"
                  className="cart__remove"
                  onClick={() => onRemove(cartItem.id)}
                  aria-label={`${cartItem.name}をカートから削除`}
                >
                  削除
                </button>
              </li>
            ))}
          </ul>

          <div className="cart__summary">
            <p>合計 {totalCount} 点</p>
            <p className="cart__total-price">¥{totalPrice.toLocaleString()}</p>
          </div>
        </>
      )}
    </section>
  )
}

export default Cart