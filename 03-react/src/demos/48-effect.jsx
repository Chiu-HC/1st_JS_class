import { useEffect, useState } from 'react';

export default function EffectMount() {
  const [count, setCount] = useState(0);

  console.log('run component');

  // useEffect(setup, deps)
  /* deps 如果是空陣列，代表JSX渲染完成後跑一次，下次元件reRender不會再執行。
   * 離開元件時才會觸發清除動作，重新計次。
   * setup 的 fn 本身有提 callback，會是在本元件銷毀時動作
   */
  useEffect(() => {
    console.log('效果執行');
    const replyA = setInterval(() => {
      console.log('A~~~');
    }, 1000);
    return () => {
      // clearTimeout();
      console.log('銷毀時機，可以做一些 clearInterval動作');
      clearInterval(replyA);
    };
  }, []);

  return (
    <section>
      <p>計數 {count}。效果只在第一次畫完後執行，請看 Console。</p>
      <button
        type="button"
        className="mt-3 rounded bg-teal-800 px-3 py-1 text-white"
        onClick={() => setCount((value) => value + 1)}
      >
        加一
      </button>
    </section>
  );
}
