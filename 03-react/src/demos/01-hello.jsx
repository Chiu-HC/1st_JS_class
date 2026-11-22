export default function Hello() {
  const userName = 'Keny';
  // 回傳是採用jsx (js 語法擴充)格式，不是標準的 html
  return (
    <section>
      <h1 className="text-2xl font-bold">{userName}~~你好</h1>
      {/* <p>這一段由元件回傳。</p> */}
      <label htmlfor="keny">這一段由元件回傳。</label>
      <input id="keny" />
    </section>
  );
}
