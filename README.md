# 喫茶 React ☕ — React + TypeScript 学習用サンプルサイト

純喫茶のメニューサイトを題材に、React と TypeScript の基本機能を一通り体験できる
サンプルプロジェクトです。
「メニューを見る → カートに追加 → 数量を変える → 注文する」という流れの中に、
React 初心者・TypeScript初心者が最初に学ぶべき要素を詰め込んでいます。

## 動かし方

```bash
npm install
npm run dev
```

コマンド実行後、表示される URL（例: http://localhost:5173）をブラウザで開いてください。

```bash
npm run build   # 型チェック（tsc）→ 本番ビルドを実行
```

## ファイル構成

```
react-learning-cafe/
├── index.html                ← ページの土台（<div id="root"> がReactの描画先）
├── tsconfig.json               ← TypeScriptのコンパイラ設定（アプリ本体用）
├── tsconfig.node.json            ← TypeScriptのコンパイラ設定（vite.config.ts用）
├── vite.config.ts                  ← Viteのビルド設定
├── src/
│   ├── main.tsx                      ← Reactアプリの起動地点
│   ├── App.tsx                         ← 全体のstateを管理する司令塔コンポーネント
│   ├── App.css                           ← 見た目のスタイル
│   ├── index.css                           ← 配色やフォントなど全体共通のスタイル
│   ├── types.ts                              ← アプリ全体で使う型定義（MenuItem, CartItemなど）
│   ├── menuData.ts                             ← メニューのサンプルデータ
│   ├── vite-env.d.ts                             ← Vite用の型参照ファイル
│   └── components/
│       ├── Header.tsx                              ← useState（開閉トグル）
│       ├── Hero.tsx                                  ← もっともシンプルなコンポーネント
│       ├── MenuList.tsx                                ← リストレンダリング・絞り込み
│       ├── MenuItemCard.tsx                              ← propsの型定義
│       ├── Cart.tsx                                        ← stateのリフトアップ・配列操作
│       ├── OrderForm.tsx                                     ← 制御コンポーネント・フォームイベントの型
│       └── Footer.tsx                                          ← useEffect + setInterval（時計）
```

## このサイトで学べること

### Reactの基本

| 機能                                              | どこで使われているか                                           |
| ------------------------------------------------- | -------------------------------------------------------------- |
| コンポーネントの分割                              | ファイル構成全体                                               |
| JSX の基本                                        | `Hero.tsx`                                                     |
| props（親→子へのデータ受け渡し）                  | `MenuItemCard.tsx`, `Cart.tsx`                                 |
| props として関数を渡す                            | `onAdd`, `onIncrease` など                                     |
| useState（状態管理）                              | `Header.tsx`, `MenuList.tsx`, `App.tsx`                        |
| 条件付きレンダリング（`&&` や三項演算子）         | `MenuItemCard.tsx`, `OrderForm.tsx`                            |
| リストレンダリング（`.map()` と `key`）           | `MenuList.tsx`, `Cart.tsx`                                     |
| イベント処理（`onClick`, `onChange`, `onSubmit`） | 各コンポーネント                                               |
| 制御コンポーネント（フォーム）                    | `OrderForm.tsx`                                                |
| state のリフトアップ                              | `App.tsx` ⇄ `Cart.tsx` / `MenuList.tsx`                        |
| イミュータブルな配列・オブジェクトの更新          | `App.tsx` の `handleAddToCart` など                            |
| useEffect（副作用・クリーンアップ）               | `OrderForm.tsx`（document.title）, `Footer.tsx`（setInterval） |

### TypeScriptの基本

| 機能                                            | どこで使われているか                                            |
| ----------------------------------------------- | --------------------------------------------------------------- |
| interface によるデータ構造の定義                | `types.ts`（`MenuItem`, `CartItem`, `CustomerInfo`）            |
| interface の拡張（`extends`）                   | `types.ts` の `CartItem extends MenuItem`                       |
| 関数コンポーネントのprops型定義                 | `MenuItemCard.tsx`, `Cart.tsx`, `MenuList.tsx`, `OrderForm.tsx` |
| props に関数の型を指定する（コールバック）      | `onAdd: (item: MenuItem) => void` など                          |
| `useState<T>` によるstateの型指定               | `Header.tsx`, `App.tsx`, `Footer.tsx` ほか                      |
| フォームイベントの型（ChangeEvent / FormEvent） | `OrderForm.tsx`                                                 |
| `type` インポート（`import type { ... }`）      | 各コンポーネントの先頭                                          |
| 戻り値の型注釈                                  | `menuData.ts` の `getCategories(): string[]`                    |

## 説明の進め方の一例

1. `types.ts` で「Reactを学ぶ前に、まずデータの形を決める」TypeScript的な考え方を紹介
2. `main.tsx` → `App.tsx` の順に、「どこからReactが動き始めるか」を説明
3. `Hero.tsx` で「コンポーネントはJSXを返す関数」という最小単位を確認
4. `MenuItemCard.tsx` で props と、その型定義（interface）の書き方を説明
5. `MenuList.tsx` で `.map()` によるリスト描画と `key` の重要性を説明
6. `Header.tsx` で `useState<T>` の基本を説明
7. `App.tsx` の `handleAddToCart` で「state は直接書き換えない」原則と、配列の型推論を説明
8. `OrderForm.tsx` で制御コンポーネント・`useEffect`・フォームイベントの型を説明
9. `Footer.tsx` で `useEffect` のクリーンアップの重要性を説明

各ファイルにはコメントで「学習ポイント」と「TypeScript固有のポイント」を明記しているので、
上から読むだけでも理解が進む構成にしています。

## JavaScript版との違いを体感してもらうコツ

授業の中で、わざと以下のようなミスをコード上で再現してみると、TypeScriptの恩恵が伝わりやすいです。

- `MenuItemCard.tsx` で `item.nam`（タイプミス）と書く → 赤線が出る
- `Cart.tsx` の `onIncrease(cartItem)`（idではなくオブジェクトごと渡す）→ 型エラーになる
- `menuData.ts` の `price: "480"`（数値であるべき箇所に文字列）→ 型エラーになる

JavaScript版ではこれらは実行するまで気づけませんが、TypeScript版ではコードを書いている最中に気づける、という違いを見せると理解が深まります。
