// components/Hero.tsx
//
// 【学習ポイント】最もシンプルな形のコンポーネント。
// state も props も使わず、ただ JSX を返すだけでも立派なコンポーネントです。
// props を受け取らないコンポーネントは、TypeScript的にも特別なことを
// 書く必要がなく、普通の関数として定義できます。

function Hero() {
  return (
    <section className="hero">
      <p className="hero__eyebrow">Welcome to a React Practice Site</p>
      <h1 className="hero__title">
        本日の一杯と、
        <br />
        Reactの基本を。
      </h1>
      <p className="hero__lead">
        ここは、紙のメニューをめくるような感覚で
        Reactの基本機能を学べる練習用サイトです。
        メニューを選ぶ・数を変える・注文するという一連の流れの中に、
        component / props / state / event / list rendering が詰まっています。
        TypeScriptで書くことで、props や state の「形」もあわせて学べます。
      </p>
      <a className="hero__cta" href="#menu">
        メニューを見る ↓
      </a>
    </section>
  )
}

export default Hero