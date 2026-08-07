import styles from "./Header.module.css";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { useState } from "react";
import { CartModal } from "../CartModal";

interface Props {
  withCart?: boolean;
}

export const Header = ({ withCart = true }: Props) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  return (
    <section className={styles.headerSection}>
      <Link className={styles.link} to={"/"}>
        <img
          className={styles.logo}
          src="../../../src/assets/shared/desktop/logo.svg"
          alt="logo"
        />
      </Link>
      <nav>
        <ul className={clsx(styles.headerNav, "subtitle")}>
          <li>
            <Link className={styles.link} to={"/"}>
              Home
            </Link>
          </li>
          <li>
            <Link className={styles.link} to={"/headphones"}>
              Headphones
            </Link>
          </li>
          <li>
            <Link className={styles.link} to={"/speakers"}>
              Speakers
            </Link>
          </li>
          <li>
            <Link className={styles.link} to={"/earphones"}>
              Earphones
            </Link>
          </li>
        </ul>
      </nav>
      {withCart && (
        <img
          className={styles.cart}
          src="../../../src/assets/shared/desktop/icon-cart.svg"
          alt="cart"
          onClick={() => setIsCartOpen(!isCartOpen)}
        ></img>
      )}
      {isCartOpen && <CartModal onClose={() => setIsCartOpen(false)} />}
    </section>
  );
};
