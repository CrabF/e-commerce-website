import styles from "./Features.module.css";
import clsx from "clsx";

interface InBoxItem {
  item: string;
  quantity: number;
}

interface Props {
  features: string;
  inBox: InBoxItem[];
}

export const Features = ({ features, inBox }: Props) => {
  return (
    <article className={styles.features}>
      <div className={styles.content}>
        <h3 className={clsx(styles.text, "h3")}>Features</h3>
        <p className={clsx(styles.text, "body", styles.description)}>
          {features}
        </p>
      </div>
      <div className={styles.content}>
        <h3 className={clsx(styles.text, "h3")}>In the box</h3>
        <ul className={styles.list}>
          {inBox.map((item) => (
            <li className={styles.inBoxItem} key={item.item}>
              <span className={clsx(styles.inBoxQuantity, "body")}>
                {`${item.quantity}x`}
              </span>
              <p className={clsx(styles.inBoxName, styles.text, "body")}>
                {item.item}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};
