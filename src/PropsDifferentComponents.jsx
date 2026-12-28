import { useState } from "react";
export default function MyApp() {
  const [count, setcount] = useState(0);
  return (
    <>
      <Mybutton onClick={() => setcount(count + 1)} />
      <ShowCount count={count} />
    </>
  );
}
function Mybutton({ onClick }) {
  return <button onClick={onClick}>Click</button>;
}
function ShowCount({ count }) {
  return <p>count is: {count}</p>;
}
