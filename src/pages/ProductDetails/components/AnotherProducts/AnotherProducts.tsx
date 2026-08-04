import styles from "./AnotherProducts.module.css";
import clsx from "clsx";
import { Button } from "../../../../components/Button";
import { useNavigate } from "react-router-dom";

interface ProductImage {
  desktop: string;
  mobile: string;
  tablet: string;
}

interface Product {
  image: ProductImage;
  name: string;
  slug: string;
}

interface Props {
  products: Product[];
}

export const AnotherProducts = (products: Props) => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <h3 className={clsx(styles.text, "h3")}>You may also like</h3>
      <ul className={styles.list}>
        {products.products.map((product) => (
          <div key={product.slug} className={styles.card}>
            <img
              className={styles.img}
              src={product.image.desktop}
              alt="product"
            />
            <h5 className={clsx(styles.text, styles.title, "h5")}>
              {product.name}
            </h5>
            <Button
              onClick={() => {
                navigate(`/product/${product.slug}`);
              }}
              text={"see product"}
              version={"primary"}
            />
          </div>
        ))}
      </ul>
    </div>
  );
};
