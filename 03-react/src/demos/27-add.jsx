import { useState } from 'react';

export default function AddDemo() {
  const [notes, setNotes] = useState(['台北城市漫遊', '花蓮山海三日']);

  /*
   * 因為 Notes是陣列，必需整個內容替換掉，才會被 React指定更新的畫面再次渲染，
   * 新增狀態下，為保留原陣列值，故要展開運算子'curNotes'取得原始值再加上新值。
   */

  const onAdd = () => {
    setNotes((curNotes) => [...curNotes, '備忘A' + (curNotes.length + 1)]);
  };

  return (
    <section>
      <button
        type="button"
        className="rounded bg-teal-800 px-3 py-1 text-white"
        onClick={onAdd}
      >
        加一則
      </button>
      <ul className="mt-3 list-disc pl-5">
        {notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </section>
  );
}
