import React, { useEffect } from "react";

type Props = {
  count: number;
  Pr: () => void;
};

function A({ count, Pr }: Props) {
  useEffect(() => {
    console.log(count);
  }, [count]);
  return (
    <>
      <div>카운트 : {count}</div>
      <button onClick={Pr}>증가</button>
    </>
  );
}
export default A;
