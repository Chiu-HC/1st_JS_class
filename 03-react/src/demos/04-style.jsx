export default function StyleDemo() {
  const panel = {
    backgroundColor: '#d5fdf7de',
    padding: '12px',
  };

  return (
    <section style={panel} className="rounded border border-blue-500">
      <label htmlFor="item-name">名稱</label>
      <input
        id="item-name"
        readOnly
        disabled={true}
        // disabled 會影響下面tailwind 外觀只有disable啟用才有效果
        value="台北城市漫遊"
        className="ml-2 rounded border px-2 disabled:bg-gray-100"
      />
    </section>
  );
}
