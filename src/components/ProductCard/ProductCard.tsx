import styles from "./ProductCard.module.css";
import { Button } from "../Button";
import clsx from "clsx";
import { Counter } from "../Counter";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { add } from "../../features/cart/cartSlice.ts";
import { useState } from "react";

interface Props {
  imageUrl: string;
  id: number;
  imagePosition?: "left" | "right";
  title: string;
  description: string;
  isNew?: boolean;
  price?: number;
  slug?: string;
}

export const ProductCard = ({
  imageUrl,
  id,
  title,
  imagePosition = "left",
  description,
  isNew = false,
  price,
  slug,
}: Props) => {
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(
      add({
        id,
        price: price || 0,
        img: imageUrl,
        quantity: quantity,
        name: title,
      }),
    );
    setQuantity(1);
  };

  return (
    <article key={slug} className={clsx(styles.card, styles[imagePosition])}>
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
        <div className={price ? styles.counterWrapper : ""}>
          {price && (
            <Counter id={id} quantity={quantity} setQuantity={setQuantity} />
          )}
          <Button
            text={price ? "add to cart" : "see product"}
            version={"primary"}
            onClick={() => {
              navigate(`/product/${slug}`);
              if (price) handleAddToCart();
            }}
          />
        </div>
      </div>
    </article>
  );
};
