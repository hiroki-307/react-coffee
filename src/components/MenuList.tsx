// components/MenuList.tsx
//
// 【学習ポイント】
// 1. 配列の .map() を使ってデータの数だけコンポーネントを並べる「リストレンダリング」
// 2. リストの各要素には必ず一意な key を渡す必要がある（Reactが変化を見分けるため）
// 3. useState を使ったカテゴリの絞り込み（フィルタリング）
//
// 【TypeScript固有のポイント】
// useState<string>('すべて') のように型を指定し、activeCategory が
// 常に文字列であることを保証しています。
// items, categories, onAdd の3つの props も interface でまとめて定義しています。

import { useState } from 'react'
import MenuItemCard from './MenuItemCard.tsx'
import type { MenuItem } from '../types'

interface MenuListProps {
  items: MenuItem[]
  categories: string[]
  onAdd: (item: MenuItem) => void
}

function MenuList({ items, categories, onAdd }: MenuListProps) {
  const [activeCategory, setActiveCategory] = useState<string>('すべて')

  const visibleItems =
    activeCategory === 'すべて'
      ? items
      : items.filter((item) => item.category === activeCategory)

  return (
    <section id="menu" className="menu-section">
      <h2 className="section-title">メニュー</h2>

      <div className="menu-filter" role="group" aria-label="カテゴリで絞り込む">
        <button
          type="button"
          className={activeCategory === 'すべて' ? 'menu-filter__btn is-active' : 'menu-filter__btn'}
          onClick={() => setActiveCategory('すべて')}
        >
          すべて
        </button>

        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={activeCategory === category ? 'menu-filter__btn is-active' : 'menu-filter__btn'}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {visibleItems.length === 0 ? (
          <p className="menu-empty">該当するメニューがありません。</p>
        ) : (
          visibleItems.map((item) => (
            <MenuItemCard key={item.id} item={item} onAdd={onAdd} />
          ))
        )}
      </div>
    </section>
  )
}

export default MenuList