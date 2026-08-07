import styles from "./Counter.module.css";
import clsx from "clsx";

interface Props {
  quantity: number;
  setQuantity: (quantity: number) => void;
}

export const Counter = ({ quantity, setQuantity }: Props) => {
  return (
    <div className={clsx(styles.counter, "subtitle")}>
      <button
        disabled={quantity === 1}
        className={styles.btn}
        onClick={() => setQuantity(quantity - 1)}
      >
        -
      </button>
      <p>{quantity}</p>
      <button
        disabled={quantity === 10}
        className={styles.btn}
        onClick={() => setQuantity(quantity + 1)}
      >
        +
      </button>
    </div>
  );
};
