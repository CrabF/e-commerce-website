import styles from "./ProductCard.module.css";
import { Button } from "../Button";
import clsx from "clsx";
import { Counter } from "../Counter";
import { useNavigate } from "react-router-dom";

interface Props {
  imageUrl: string;
  imagePosition?: "left" | "right";
  title: string;
  description: string;
  isNew?: boolean;
  price?: string;
  slug: string;
}

export const ProductCard = ({
  imageUrl,
  title,
  imagePosition = "left",
  description,
  isNew = false,
  price,
  slug,
}: Props) => {
  const navigate = useNavigate();

  return (
    <article className={clsx(styles.card, styles[imagePosition])}>
      <img src={imageUrl} className={styles.image} alt={"picture"} />
      <div className={styles.cardContent}>
        {isNew && (
          <p className={clsx(styles.newProduct, "overline")}>New product</p>
        )}
        <h2 className={clsx(styles.text, "h2")}>{title}</h2>
        <p className={clsx(styles.text, styles.description, "body")}>
          {description}
        </p>
        {price && (
          <p className={clsx(styles.text, "h6", styles.price)}>{price}</p>
        )}
        <div className={price && styles.counterWrapper}>
          {price && <Counter />}
          <Button
            text={price ? "add to cart" : "see product"}
            version={"primary"}
            onClick={() => navigate(`/product/${slug}`)}
          />
        </div>
      </div>
    </article>
  );
};
