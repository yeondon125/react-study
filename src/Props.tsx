import { useState } from "react";
import A from "./A";

function Props() {
  const [count, setcount] = useState(1);
  const Pr = () => {
    setcount((prev) => prev + 1);
  };
  return (
    <>
      <div>카운트 : {count}</div>
      <A count={count} Pr={Pr} />
    </>
  );
}
export default Props;
