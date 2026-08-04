import styles from "./MiniCardsList.module.css";
import clsx from "clsx";
import { Button } from "../Button";
import { useNavigate } from "react-router-dom";

export const MiniCardsList = () => {
  const navigate = useNavigate();

  return (
    <ul className={styles.productsList}>
      <li
        onClick={() => navigate("/headphones")}
        className={clsx(styles.product, styles.img1)}
      >
        <h3 className={clsx(styles.text, "h6")}>Headphones</h3>
        <Button text={"shop"} version={"additional"}></Button>
      </li>
      <li
        onClick={() => navigate("/speakers")}
        className={clsx(styles.product, styles.img2)}
      >
        <h3 className={clsx(styles.text, "h6")}>Speakers</h3>
        <Button text={"shop"} version={"additional"}></Button>
      </li>
      <li
        onClick={() => navigate("/earphones")}
        className={clsx(styles.product, styles.img3)}
      >
        <h3 className={clsx(styles.text, "h6")}>Earphones</h3>
        <Button text={"shop"} version={"additional"}></Button>
      </li>
    </ul>
  );
};
