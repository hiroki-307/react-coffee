// components/MenuItemCard.tsx
//
// 【学習ポイント】props（プロパティ）の基本。
// 親コンポーネント（MenuList）から「このカードに表示する1品分のデータ」を
// item という props として受け取って表示しています。
// onAdd は「カートに追加するときに呼んでほしい関数」を親から渡してもらったもの。
//
// 【TypeScript固有のポイント】
// このコンポーネントが受け取る props の「形」を interface で定義し、
// `function MenuItemCard({ item, onAdd }: MenuItemCardProps)` のように
// 関数の引数に型を付けています。こうしておくと、
//   - item.nam という存在しないプロパティへのタイプミスがすぐエラーになる
//   - onAdd に関数以外を渡すとエラーになる
// といった恩恵がエディタ上ですぐに得られます。

import type { MenuItem } from '../types'

interface MenuItemCardProps {
  item: MenuItem
  /** クリックされたメニューをカートに追加してほしい、という親への通知関数 */
  onAdd: (item: MenuItem) => void
}

function MenuItemCard({ item, onAdd }: MenuItemCardProps) {
  return (
    <article className="menu-card">
      {item.recommended && <span className="menu-card__badge">本日のおすすめ</span>}

      <div className="menu-card__header">
        <h3 className="menu-card__name">{item.name}</h3>
        <p className="menu-card__price">¥{item.price.toLocaleString()}</p>
      </div>

      <p className="menu-card__description">{item.description}</p>

      <div className="menu-card__footer">
        {item.spicy ? <span className="menu-card__spicy">🌶️ スパイシー</span> : <span />}

        <button type="button" className="menu-card__add" onClick={() => onAdd(item)}>
          カートに追加
        </button>
      </div>
    </article>
  )
}

export default MenuItemCard