import styles from "./CartModal.module.css";
import { createPortal } from "react-dom";
import { Button } from "../Button";
import clsx from "clsx";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/store.ts";
import { Counter } from "../Counter";
import { removeAll } from "../../features/cart/cartSlice.ts";
import { useNavigate } from "react-router-dom";

interface Props {
  onClose: () => void;
}

const shortNames = {
  "YX1 Wireless Earphones": "YX1",
  "XX59 Headphones": "XX59",
  "XX99 Mark I Headphones": "XX99 MK I",
  "XX99 Mark II Headphones": "XX99 MK II",
  "ZX7 Speaker": "ZX7",
  "ZX9 Speaker": "ZX9",
};

const EmptyCart = () => (
  <h4 className={clsx(styles.text, "h3", styles.emptyText)}>Cart is empty</h4>
);

export const CartModal = ({ onClose }: Props) => {
  const products = useSelector((state: RootState) => state.cart);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const finalPrice = products.reduce(
    (acc, product) => acc + product.price * product.quantity,
    0,
  );

  return createPortal(
    <div onClick={onClose} className={styles.background}>
      <div
        onClick={(e) => {
          e.stopPropagation();
        }}
        className={clsx(styles.modal, !products.length && styles.empty)}
      >
        {products.length ? (
          <>
            <div>
              <div className={styles.header}>
                <div className={styles.amount}>
                  <h6 className={clsx(styles.text, "h6")}>Cart</h6>
                  <span className={clsx(styles.text, "h6")}>
                    {`(${products.length})`}
                  </span>
                </div>
                <Button
                  className={clsx(styles.btn, "body")}
                  text={"Remove all"}
                  version={"additional"}
                  withIcon={false}
                  onClick={() => dispatch(removeAll())}
                />
              </div>
              <ul className={styles.list}>
                {products.map((product) => (
                  <li className={styles.product} key={product.id}>
                    <img
                      className={styles.img}
                      src={product.img}
                      alt={product.name}
                    />
                    <div className={styles.textBox}>
                      <h6
                        className={clsx(
                          styles.text,
                          "body",
                          styles.productName,
                        )}
                      >
                        {shortNames[product.name as keyof typeof shortNames]}
                      </h6>
                      <span
                        className={clsx(styles.text, "overline", styles.price)}
                      >
                        {product.price}
                      </span>
                    </div>
                    <Counter
                      id={product.id}
                      inModal
                      quantity={product.quantity}
                    />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className={styles.total}>
                <span className={clsx(styles.text, styles.spec, "body")}>
                  Total
                </span>
                <span className={clsx(styles.text, "h6")}>{finalPrice}</span>
              </div>
              <Button
                className={styles.checkoutBtn}
                text={"checkout"}
                version={"primary"}
                onClick={() => navigate("/checkout")}
              />
            </div>
          </>
        ) : (
          <EmptyCart />
        )}
      </div>
    </div>,
    document.querySelector("body")!,
  );
};
