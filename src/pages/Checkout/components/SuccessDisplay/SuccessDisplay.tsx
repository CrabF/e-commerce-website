import styles from "./SuccessDisplay.module.css";
import { Button } from "../../../../components/Button";
import clsx from "clsx";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../store/store";
import { shortNames } from "../../../../data/sharedData";
import { removeAll } from "../../../../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";

interface Props {
  onClose: () => void;
}

export const SuccessDisplay = ({ onClose }: Props) => {
  const products = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const total = products.reduce((acc, product) => acc + product.price, 0);
  const otherItems =
    products.reduce((acc, product) => acc + product.quantity, 0) - 1;
  const firstProduct = products[0];
  console.log(products);
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <img
          className={styles.image}
          src="../../../../src/assets/checkout/icon-order-confirmation.svg"
          alt="success"
        />
        <h2 className={clsx(styles.text, styles.title, "h3")}>
          Thank you for your order
        </h2>
        <p className={clsx(styles.text, styles.notice, "body")}>
          You will receive an email confirmation shortly.
        </p>
        <div className={styles.blockInfo}>
          <div className={styles.blockInfoLeft}>
            <div className={styles.cardInfo}>
              <img
                className={styles.cardImage}
                src={firstProduct.img}
                alt={firstProduct.name}
              />
              <div>
                <span className={clsx(styles.cardName, "body")}>
                  {shortNames[firstProduct.name as keyof typeof shortNames]}
                </span>
                <span
                  className={clsx(styles.price, "overline")}
                >{`$ ${firstProduct.price}`}</span>
              </div>
              <span className={styles.quantity}>{firstProduct.quantity}</span>
            </div>

            {otherItems > 0 ? (
              <>
                <div className={styles.separator}></div>
                <p className={clsx(styles.text, styles.note, "body")}>
                  and <span>{otherItems}</span> other item
                  {otherItems > 1 ? "s" : ""}
                </p>
              </>
            ) : (
              <></>
            )}
          </div>
          <div className={styles.blockInfoRight}>
            <span className={clsx(styles.total, styles.text, "body")}>
              Grand total
            </span>
            <span className={clsx(styles.totalSum, "h6")}>{`$ ${total}`}</span>
          </div>
        </div>
        <Button
          onClick={() => {
            dispatch(removeAll());
            navigate("/");
            onClose();
          }}
          className={styles.btn}
          version={"primary"}
          text={"Back to home"}
        />
      </div>
    </div>
  );
};
