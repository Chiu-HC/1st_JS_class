import { useState } from 'react';

export default function PreventDemo() {
  const [city, setCity] = useState('台北城市漫遊');
  const [message, setMessage] = useState('');

  // const handleSubmit = (event) => {
  //   event.preventDefault(); // 取消 form submit 預定跑 action位置動作
  //   setMessage('送出 ' + name);
  // };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setMessage('送出 ' + city);
      }}
      className="grid max-w-sm gap-3"
      action="google.com"
    >
      <input
        value={city}
        onChange={(event) => setCity(event.target.value)}
        className="rounded border px-2 py-1"
      />
      <button
        type="submit"
        className="rounded bg-teal-600 px-3 py-1 text-white"
      >
        送出
      </button>
      <p>{message}</p>
    </form>
  );
}
