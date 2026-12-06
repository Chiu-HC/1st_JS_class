export default function Card0() {
  const title = '新北城市散步';
  return (
    <article className="rounded border border-stone-200 bg-white p-4">
      <h2 className="text-lg font-semibold">0 - {title}</h2>
    </article>
  );
}

// export function Card1(attr) {
//   console.log('attr', attr);
//   return (
//     <article className="rounded border border-stone-200 bg-white p-4">
//       <h2 className="text-lg font-semibold">
//         1 - {attr.title}-{attr.user}-{attr.location}
//       </h2>
//     </article>
//   );
// }

// export function Card1({ title, data: { user, location } }) {
//   return (
//     <article className="rounded border border-stone-200 bg-white p-4">
//       <h2 className="text-lg font-semibold">
//         1 - {title} - {user} - {location}
//       </h2>
//     </article>
//   );
// }
export function Card1({ title, data: { count, price } }) {
  return (
    <article className="rounded border border-stone-200 bg-white p-4">
      <h2 className="text-lg font-semibold">
        1 - {title} - {count} 人出團 - 總價$ {price}
      </h2>
    </article>
  );
}

export function Card2({ title }) {
  return (
    <article className="rounded border border-stone-200 bg-white p-4">
      <h2 className="text-lg font-semibold">2 - {title}</h2>
    </article>
  );
}
