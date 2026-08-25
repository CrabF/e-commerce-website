import styles from "./Cart.module.css";
import { Button } from "../Button";
import clsx from "clsx";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/store.ts";
import { Counter } from "../Counter";
import { removeAll } from "../../features/cart/cartSlice.ts";
import { useNavigate } from "react-router-dom";
import * as React from "react";

const shortNames = {
  "YX1 Wireless Earphones": "YX1",
  "XX59 Headphones": "XX59",
  "XX99 Mark I Headphones": "XX99 MK I",
  "XX99 Mark II Headphones": "XX99 MK II",
  "ZX7 Speaker": "ZX7",
  "ZX9 Speaker": "ZX9",
};

const shipping = 50;

interface Props {
  slug?: string;
  onSubmit?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const EmptyCart = () => (
  <h4 className={clsx(styles.text, "h3", styles.emptyText)}>Cart is empty</h4>
);

export const Cart = ({ slug, onSubmit }: Props) => {
  const isCheckout = slug === "/checkout";
  const products = useSelector((state: RootState) => state.cart);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const priceWithoutShipping = products.reduce(
    (acc, product) => acc + product.price * product.quantity,
    0,
  );

  const tax = Math.round(priceWithoutShipping * 0.2);
  const finalPrice = priceWithoutShipping + shipping;

  const handleCheckout = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (onSubmit) {
      return onSubmit(e);
    }
    // navigate("/")
    return isCheckout ? "" : navigate("/checkout");
  };

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
      }}
      className={clsx(
        isCheckout ? styles.checkout : styles.modal,
        !products.length && styles.empty,
      )}
    >
      {products.length ? (
        <>
          <div>
            {isCheckout ? (
              <h6 className={clsx(styles.text, "h6")}>Summary</h6>
            ) : (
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
            )}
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
                      className={clsx(styles.text, "body", styles.productName)}
                    >
                      {shortNames[product.name as keyof typeof shortNames]}
                    </h6>
                    <span
                      className={clsx(styles.text, "overline", styles.price)}
                    >
                      {product.price}
                    </span>
                  </div>
                  {isCheckout ? (
                    <span
                      className={clsx(styles.checkoutQuantity, "body")}
                    >{`x${product.quantity}`}</span>
                  ) : (
                    <Counter
                      id={product.id}
                      inModal
                      quantity={product.quantity}
                    />
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div
              className={clsx(
                styles.priceBlock,
                isCheckout && styles.priceBlockSpec,
              )}
            >
              <span className={clsx(styles.text, styles.spec, "body")}>
                Total
              </span>
              <span className={clsx(styles.text, "h6")}>
                {priceWithoutShipping}
              </span>
            </div>
            {isCheckout && (
              <>
                <div className={clsx(styles.priceBlockSpec, styles.priceBlock)}>
                  <span className={clsx(styles.text, styles.spec, "body")}>
                    Shipping
                  </span>
                  <span className={clsx(styles.text, "h6")}>{shipping}</span>
                </div>

                <div className={clsx(styles.priceBlock)}>
                  <span className={clsx(styles.text, styles.spec, "body")}>
                    Vat (Included)
                  </span>
                  <span className={clsx(styles.text, "h6")}>{tax}</span>
                </div>
                <div
                  className={clsx(styles.priceBlockSpec2, styles.priceBlock)}
                >
                  <span className={clsx(styles.text, styles.spec, "body")}>
                    Grand Total
                  </span>
                  <span className={clsx(styles.text, "h6", styles.textSpec)}>
                    {finalPrice}
                  </span>
                </div>
              </>
            )}
            <Button
              className={styles.checkoutBtn}
              text={isCheckout ? "continue & pay" : "checkout"}
              version={"primary"}
              onClick={(e) => handleCheckout(e)}
            />
          </div>
        </>
      ) : (
        <EmptyCart />
      )}
    </div>
  );
};
