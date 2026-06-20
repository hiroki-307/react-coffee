// types.ts
//
// 【学習ポイント】TypeScriptでは、アプリ全体で使う「型」を
// 1つのファイルにまとめておくと、どのコンポーネントからも import して使い回せます。
// interface は「このオブジェクトはこういう形をしている」という設計図のようなものです。

/** メニュー1品分のデータの形 */
export interface MenuItem {
  id: string
  category: string
  name: string
  price: number
  description: string
  spicy: boolean
  recommended: boolean
}

/**
 * カートに入っている1品分のデータの形。
 * 【学習ポイント】MenuItem の全プロパティに加えて quantity（数量）を持つ。
 * `extends` を使うと既存のinterfaceを拡張できる（継承に似た仕組み）。
 */
export interface CartItem extends MenuItem {
  quantity: number
}

/** 注文フォームで入力されるお客様情報の形 */
export interface CustomerInfo {
  name: string
  seat: string
  note: string
}