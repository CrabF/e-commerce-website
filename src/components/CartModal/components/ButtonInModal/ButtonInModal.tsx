import styles from "./ButtonInModal.module.css";
import { useDispatch } from "react-redux";
import { addQuantity, remove } from "../../../../features/cart/cartSlice";

interface ButtonInModalProps {
  type: "plus" | "minus";
  quantity: number;
  setQuantity: (quantity: number) => void;
  id: number;
}

export const ButtonInModal = ({
  type,
  quantity,
  setQuantity,
  id,
}: ButtonInModalProps) => {
  const sign = type === "plus" ? "+" : "-";
  const dispatch = useDispatch();

  const handleRemove = () => {
    setQuantity(quantity - 1);
    dispatch(remove({ cardId: id }));
  };

  const handleAddQuantity = () => {
    setQuantity(quantity + 1);
    dispatch(addQuantity({ cardId: id }));
  };

  const handleOnClick = () => {
    return type === "plus" ? handleAddQuantity() : handleRemove();
  };

  return (
    <button
      disabled={type === "plus" ? quantity === 10 : quantity === 0}
      className={styles.btn}
      onClick={() => {
        handleOnClick();
      }}
    >
      {sign}
    </button>
  );
};
