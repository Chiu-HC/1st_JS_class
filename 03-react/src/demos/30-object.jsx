import { useState } from 'react';

export default function ObjectDemo() {
  const [profile, setProfile] = useState({ name: '阿光', city: '台中' });

  // 修改版一
  // const onMove = (targetCity) => {
  //   setProfile((current) => ({ ...current, city: targetCity }));
  // };
  // const onRename = (targetName) => {
  //   setProfile((current) => ({ ...current, name: targetName }));
  // };

  // return (
  //   <section className="text-center">
  //     <div className="flex gap-2 text-white justify-center">
  //       <button
  //         type="button"
  //         className="rounded bg-red-600 px-3 py-1 text-white"
  //         onClick={() => onRename('曉華')}
  //       >
  //         曉華
  //       </button>
  //       <button
  //         type="button"
  //         className="rounded bg-red-600 px-3 py-1 text-white"
  //         onClick={() => onRename('小美')}
  //       >
  //         小美
  //       </button>
  //       <button
  //         type="button"
  //         className="rounded bg-teal-600 px-3 py-1 text-white"
  //         onClick={() => onMove('高雄')}
  //       >
  //         高雄
  //       </button>
  //       <button
  //         type="button"
  //         className="rounded bg-teal-600 px-3 py-1 text-white"
  //         onClick={() => onMove('台南')}
  //       >
  //         台南
  //       </button>
  //     </div>
  //     <p>
  //       {profile.name} 在 {profile.city}
  //     </p>

  // 修改版二
  const onEdit = (overOBJ) => {
    setProfile((current) => ({ ...current, ...overOBJ }));
  };

  return (
    <section className="text-center">
      <div className="flex gap-2 text-white justify-center">
        <button
          type="button"
          className="rounded bg-red-600 px-3 py-1 text-white"
          onClick={() => onEdit({ name: '曉華' })}
        >
          曉華
        </button>
        <button
          type="button"
          className="rounded bg-red-600 px-3 py-1 text-white"
          onClick={() => onEdit({ name: '小美' })}
        >
          小美
        </button>
        <button
          type="button"
          className="rounded bg-teal-600 px-3 py-1 text-white"
          onClick={() => onEdit({ city: '高雄' })}
        >
          高雄
        </button>
        <button
          type="button"
          className="rounded bg-teal-600 px-3 py-1 text-white"
          onClick={() => onEdit({ city: '台南' })}
        >
          台南
        </button>
      </div>
      <p>
        {profile.name} 在 {profile.city}
      </p>
    </section>
  );
}
