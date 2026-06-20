// menuData.ts
//
// 【学習ポイント】コンポーネントと「データ」を別ファイルに分けることがよくあります。
// こうしておくと、メニューを増やしたいときにこのファイルだけ直せばよくなります。
// `: MenuItem[]` と書くことで「これは MenuItem の形をした要素の配列だ」と
// TypeScriptに伝えています。これにより、price に文字列を入れてしまうといった
// ミスをエディタ上で即座に検知できます。

import type { MenuItem } from './types'

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm01',
    category: 'コーヒー',
    name: 'ドリップコーヒー',
    price: 480,
    description: '深煎り豆を一杯ずつ丁寧に。香り高く、苦味とコクのバランスが良い一杯。',
    spicy: false,
    recommended: true,
  },
  {
    id: 'm02',
    category: 'コーヒー',
    name: 'カフェオレ',
    price: 580,
    description: '濃いめのコーヒーにミルクをたっぷりと。優しい甘さで朝にぴったり。',
    spicy: false,
    recommended: false,
  },
  {
    id: 'm03',
    category: '紅茶',
    name: 'アールグレイ',
    price: 520,
    description: 'ベルガモットの爽やかな香りが特徴の定番紅茶。',
    spicy: false,
    recommended: false,
  },
  {
    id: 'm04',
    category: '紅茶',
    name: '和紅茶',
    price: 560,
    description: '国産茶葉を使用したまろやかな味わいの紅茶。渋みが少なめ。',
    spicy: false,
    recommended: true,
  },
  {
    id: 'm05',
    category: '軽食',
    name: 'カレーライス',
    price: 980,
    description: '十数種のスパイスを使ったスパイシーな欧風カレー。辛さ控えめもご用意。',
    spicy: true,
    recommended: true,
  },
  {
    id: 'm06',
    category: '軽食',
    name: 'ナポリタン',
    price: 880,
    description: '喫茶店の定番、昔ながらのケチャップ味パスタ。',
    spicy: false,
    recommended: false,
  },
  {
    id: 'm07',
    category: 'スイーツ',
    name: 'クラシックプリン',
    price: 450,
    description: '固めの食感と濃厚な卵の風味が自慢の昔ながらのプリン。',
    spicy: false,
    recommended: true,
  },
  {
    id: 'm08',
    category: 'スイーツ',
    name: 'バナナパフェ',
    price: 780,
    description: 'バナナとソフトクリーム、コーンフレークの黄金コンビ。',
    spicy: false,
    recommended: false,
  },
]

// カテゴリの一覧を取り出すユーティリティ関数。
// 戻り値の型 `: string[]` も明示しておくと、呼び出し側で何が返るか一目でわかる。
export function getCategories(): string[] {
  return Array.from(new Set(MENU_ITEMS.map((item) => item.category)))
}