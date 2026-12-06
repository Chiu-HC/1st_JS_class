import { useState } from 'react';
// 註解的是js的用法
export default function CountDemo() {
  console.log('ContDemo render');
  // let count = 0;
  const [count, setCount] = useState(0);

  return (
    <section>
      <p>次數 {count}</p>
      <button
        type="button"
        className="rounded bg-teal-600 px-6 py-2 text-white"
        onClick={() => {
          // count += 1;
          // console.log('count', count);
          setCount(count + 1);
        }}
      >
        加一
      </button>
      <button
        type="button"
        className="rounded bg-red-600 px-6 py-2 text-white ml-2"
        onClick={() => setCount(0)}
      >
        歸零
      </button>
    </section>
  );
}

// export default function CountDemo() {
//   const [count, setCount] = useState(0);

//   return (
//     <section>
//       <p>次數 {count}</p>
//       <button
//         type="button"
//         className="rounded bg-teal-800 px-3 py-1 text-white"
//         onClick={() => setCount(count + 1)}
//       >
//         加一
//       </button>
//     </section>
//   );
// }
