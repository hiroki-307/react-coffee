// components/Header.tsx
//
// 【学習ポイント】useState の基本。
// 「状態（state）」とは、コンポーネントが覚えておく値のことです。
// ここではスマホ表示時のナビゲーション開閉に使っています。
//
// 【TypeScript固有のポイント】
// useState<boolean>(false) のように型を指定すると、
// isNavOpen が「boolean以外の値にはなり得ない」とエディタが保証してくれます。
// 実は今回は初期値が false なので型推論で boolean と判断され、
// <boolean> を省略しても同じ意味になりますが、ここでは明示しています。

import { useState } from 'react'

function Header() {
  const [isNavOpen, setIsNavOpen] = useState<boolean>(false)

  function handleToggleNav() {
    setIsNavOpen(!isNavOpen)
  }

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <p className="site-header__logo">喫茶 React</p>

        <button
          type="button"
          className="site-header__toggle"
          onClick={handleToggleNav}
          aria-expanded={isNavOpen}
          aria-label="メニューを開く"
        >
          {isNavOpen ? '閉じる ×' : 'メニュー ☰'}
        </button>

        {isNavOpen && (
          <nav className="site-header__nav">
            <a href="#menu">メニュー</a>
            <a href="#order">注文する</a>
            <a href="#about">お店について</a>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header