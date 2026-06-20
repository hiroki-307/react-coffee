// components/OrderForm.tsx
//
// 【学習ポイント】
// 1. 「制御コンポーネント（controlled component）」
//    input の value を state に紐づけ、onChange で state を更新する形。
// 2. useEffect の基本的な使い方（依存配列の値が変わったときに副作用を実行）。
//
// 【TypeScript固有のポイント】
// フォームのイベントハンドラには、それぞれ専用の型があります。
//   - input の onChange  → React.ChangeEvent<HTMLInputElement>
//   - select の onChange → React.ChangeEvent<HTMLSelectElement>
//   - textarea の onChange → React.ChangeEvent<HTMLTextAreaElement>
//   - form の onSubmit   → React.FormEvent<HTMLFormElement>
// 要素の種類ごとに型が分かれているのは、例えば <select> には .value はあっても
// .checked は無い、というようにDOM要素ごとに持っているプロパティが違うためです。
// 型を指定することで event.target.value が「ちゃんと文字列である」と
// TypeScriptが保証してくれます。

import { useEffect, useState, type FormEvent, type ChangeEvent } from 'react'
import type { CustomerInfo } from '../types'

interface OrderFormProps {
  hasItemsInCart: boolean
  onSubmitOrder: (customerInfo: CustomerInfo) => void
}

function OrderForm({ hasItemsInCart, onSubmitOrder }: OrderFormProps) {
  const [name, setName] = useState<string>('')
  const [seat, setSeat] = useState<string>('カウンター席')
  const [note, setNote] = useState<string>('')
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false)

  useEffect(() => {
    if (name.trim() !== '') {
      document.title = `${name}様のご注文 | 喫茶 React`
    } else {
      document.title = '喫茶 React | はじめてのReact学習サイト'
    }

    return () => {
      document.title = '喫茶 React | はじめてのReact学習サイト'
    }
  }, [name])

  // イベントの型を引数に明示することで、event.target.value が string だと
  // TypeScriptに伝わり、setName へそのまま渡せるようになる。
  function handleNameChange(event: ChangeEvent<HTMLInputElement>) {
    setName(event.target.value)
  }

  function handleSeatChange(event: ChangeEvent<HTMLSelectElement>) {
    setSeat(event.target.value)
  }

  function handleNoteChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setNote(event.target.value)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // フォームのデフォルト動作（ページの再読み込み）を止める
    event.preventDefault()

    if (!hasItemsInCart || name.trim() === '') {
      return
    }

    onSubmitOrder({ name, seat, note })
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <section className="order-form order-form--done">
        <h2 className="section-title">ご注文ありがとうございます</h2>
        <p>{name} 様、{seat}にてお待ちください。（これは学習用サイトのデモ表示です）</p>
      </section>
    )
  }

  return (
    <section className="order-form">
      <h2 className="section-title">お客様情報</h2>

      <form onSubmit={handleSubmit} className="order-form__form">
        <label className="order-form__field">
          <span>お名前</span>
          <input
            type="text"
            value={name}
            onChange={handleNameChange}
            placeholder="例）山田 太郎"
            required
          />
        </label>

        <label className="order-form__field">
          <span>お席</span>
          <select value={seat} onChange={handleSeatChange}>
            <option value="カウンター席">カウンター席</option>
            <option value="窓際の席">窓際の席</option>
            <option value="個室">個室</option>
          </select>
        </label>

        <label className="order-form__field">
          <span>備考（任意）</span>
          <textarea
            value={note}
            onChange={handleNoteChange}
            placeholder="アレルギーなどあればご記入ください"
            rows={3}
          />
        </label>

        <button
          type="submit"
          className="order-form__submit"
          disabled={!hasItemsInCart || name.trim() === ''}
        >
          この内容で注文する
        </button>

        {!hasItemsInCart && (
          <p className="order-form__hint">※ カートが空のため注文できません</p>
        )}
      </form>
    </section>
  )
}

export default OrderForm