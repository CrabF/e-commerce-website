import styles from "./ProductDetails.module.css";
import { Header } from "../../components/Header";
import { ProductCard } from "../../components/ProductCard";
import { MiniCardsList } from "../../components/MiniCardsList";
import { About } from "../../components/About";
import { Footer } from "../../components/Footer";
import { Button } from "../../components/Button";
import clsx from "clsx";
import { Features } from "./components/Features";
import { useNavigate, useParams } from "react-router-dom";
import products from "../../data/data.json";
import { Gallery } from "./components/Gallery";
import { AnotherProducts } from "./components/AnotherProducts";

export const ProductDetails = () => {
  const slug = useParams().slug;
  const product = products.find((product) => product.slug === slug);

  const navigate = useNavigate();

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Header />
        </div>
      </header>
      <main className={styles.main}>
        <div className={styles.mainContent}>
          <Button
            className={clsx(styles.btn, "body")}
            withIcon={false}
            text={"go back"}
            version={"additional"}
            onClick={() => navigate(-1)}
          ></Button>
          <ProductCard
            key={product!.slug}
            id={product!.id}
            price={product?.price}
            isNew={product!.new}
            title={product!.name}
            description={product!.description}
            imageUrl={product!.categoryImage.desktop}
            slug={product!.slug}
          />
          <Features features={product!.features} inBox={product!.includes} />
          <Gallery
            thumbnails={[
              product!.gallery.first.desktop,
              product!.gallery.second.desktop,
            ]}
            mainImage={product!.gallery.third.desktop}
          />
          <AnotherProducts products={product!.others} />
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
