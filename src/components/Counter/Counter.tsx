import styles from "./Counter.module.css";
import clsx from "clsx";
import { useState } from "react";

export const Counter = () => {
  const [count, setCount] = useState(1);

  return (
    <div className={clsx(styles.counter, "subtitle")}>
      <button
        disabled={count === 1}
        className={styles.btn}
        onClick={() => setCount(count - 1)}
      >
        -
      </button>
      <p>{count}</p>
      <button
        disabled={count === 10}
        className={styles.btn}
        onClick={() => setCount(count + 1)}
      >
        +
      </button>
    </div>
  );
};
