import styles from "./Counter.module.css";
import clsx from "clsx";
import { ButtonInCart } from "../Cart/components/ButtonInCart";
import { useState } from "react";

interface Props {
  quantity: number;
  setQuantity?: (quantity: number) => void;
  id: number;
  inModal?: boolean;
}

export const Counter = ({
  quantity,
  setQuantity,
  id,
  inModal = false,
}: Props) => {
  const [localQuantity, setLocalQuantity] = useState(quantity);
  return (
    <div className={clsx(styles.counter, "subtitle")}>
      {inModal ? (
        <ButtonInCart
          id={id}
          setQuantity={setLocalQuantity}
          quantity={localQuantity}
          type={"minus"}
        />
      ) : (
        <button
          disabled={quantity === 1}
          className={styles.btn}
          onClick={() => (setQuantity ? setQuantity(quantity - 1) : undefined)}
        >
          -
        </button>
      )}
      <p>{inModal ? localQuantity : quantity}</p>
      {inModal ? (
        <ButtonInCart
          id={id}
          setQuantity={setLocalQuantity}
          quantity={localQuantity}
          type={"plus"}
        />
      ) : (
        <button
          disabled={quantity === 10}
          className={styles.btn}
          onClick={() => (setQuantity ? setQuantity(quantity + 1) : undefined)}
        >
          +
        </button>
      )}
    </div>
  );
};
