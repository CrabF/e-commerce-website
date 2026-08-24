import { Header } from "../../components/Header";
import styles from "./Headphones.module.css";
import clsx from "clsx";
import { ProductCard } from "../../components/ProductCard";
import { MiniCardsList } from "../../components/MiniCardsList";
import { About } from "../../components/About";
import { Footer } from "../../components/Footer";
import products from "../../data/data.json";

export const Headphones = () => {
  const productsList = products.filter(
    (product) => product.category === "headphones",
  );

  productsList.sort((a, b) => b.name.localeCompare(a.name, "en"));

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Header />
          <div className={styles.row}></div>
          <h1 className={clsx(styles.title, "h2")}>
            {productsList[0].category}
          </h1>
        </div>
      </header>
      <main className={styles.main}>
        <div className={styles.mainContent}>
          <ul className={styles.productList}>
            {productsList.map((product, index: number) => (
              <li key={product.id}>
                <ProductCard
                  id={product.id}
                  imagePosition={index % 2 === 0 ? "left" : "right"}
                  isNew={product.new}
                  title={product.name}
                  description={product.description}
                  imageUrl={product.image.desktop}
                  slug={product.slug}
                />
              </li>
            ))}
          </ul>
          <MiniCardsList />
          <About />
        </div>
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
};
