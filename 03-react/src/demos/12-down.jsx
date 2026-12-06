import Card, { Card1, Card2 } from './12-subComponent.jsx';
// function Card({ title }) {
//   return (
//     <article className="rounded border border-stone-200 bg-white p-4">
//       <h2 className="text-lg font-semibold">{title}</h2>
//     </article>
//   );
// }

export default function DownDemo() {
  const title = '台北城市漫遊';
  // const deffCard = ['桃園', '新竹', '台中', '彰化'];

  return (
    <section className="grid gap-3">
      <Card title={title} />
      {/* <Card1 title={title} data={{ user: 'Sandy', location: 'Taipei' }} /> */}
      <Card1 title={title} data={{ count: 3, price: 2000 }} />
      <Card2 title={title} />
      {/* {diffCard.map((item) => (
        <Card2 title={item} />
      ))} 有另一種做法要看影片解說 */}
    </section>
  );
}
