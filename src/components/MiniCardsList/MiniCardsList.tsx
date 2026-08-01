import styles from "./MiniCardsList.module.css";
import clsx from "clsx";
import { Button } from "../Button";

export const MiniCardsList = () => {
  return (
    <ul className={styles.productsList}>
      <li className={clsx(styles.product, styles.img1)}>
        <h3 className={clsx(styles.text, "h6")}>Headphones</h3>
        <Button text={"shop"} version={"additional"}></Button>
      </li>
      <li className={clsx(styles.product, styles.img2)}>
        <h3 className={clsx(styles.text, "h6")}>Speakers</h3>
        <Button text={"shop"} version={"additional"}></Button>
      </li>
      <li className={clsx(styles.product, styles.img3)}>
        <h3 className={clsx(styles.text, "h6")}>Earphones</h3>
        <Button text={"shop"} version={"additional"}></Button>
      </li>
    </ul>
  );
};
