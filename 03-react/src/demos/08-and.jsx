export default function AndDemo() {
  const discount = 50;
  const hasTag = true;
  /**
   *  0 && 99
   *  && 特性是前者False則取前者Value，否則取後者Value
   */
  return (
    <section>
      <h1 className="text-2xl font-bold">台北城市漫遊</h1>
      <p>價格 12800</p>
      <hr />
      {/* {discount > 0 ? <p>折扣{discount}</p> : null} */}
      {/* {discount > 0 && <p>折扣 {discount}</p>} */}
      {discount > 0 && <p>折扣 {discount}</p>}
      {hasTag && <p>本週推薦</p>}
    </section>
  );
}
