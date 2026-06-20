// components/Footer.tsx
//
// 【学習ポイント】useEffect + setInterval の組み合わせ。
// 「定期的に何かを実行し続ける」処理の代表例として、現在時刻を1秒ごとに更新する
// 簡単な時計を作っています。
//
// 【TypeScript固有のポイント】
// setInterval の戻り値の型は実行環境によって異なります
// （ブラウザでは number、Node.jsでは NodeJS.Timeout）。
// ここでは Vite（ブラウザ向けビルド）なので number 型になります。
// useState<Date>(new Date()) のように、Date型であることも明示しています。

import { useEffect, useState } from 'react'

function Footer() {
  const [now, setNow] = useState<Date>(new Date())

  useEffect(() => {
    const timerId: number = window.setInterval(() => {
      setNow(new Date())
    }, 1000)

    // クリーンアップ関数。コンポーネントが消えるときにタイマーを必ず止める。
    return () => {
      window.clearInterval(timerId)
    }
  }, [])

  const timeText = now.toLocaleTimeString('ja-JP')

  return (
    <footer id="about" className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__shop">喫茶 React</p>
        <p className="site-footer__time">現在時刻：{timeText}</p>
        <p className="site-footer__note">
          ※ このサイトは React の基本機能を学ぶためのサンプルです。実在のお店ではありません。
        </p>
      </div>
    </footer>
  )
}

export default Footer