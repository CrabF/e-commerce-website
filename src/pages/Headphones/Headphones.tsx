import { Header } from "../../components/Header";
import styles from "./Headphones.module.css";
import clsx from "clsx";
import { ProductCard } from "../../components/ProductCard";
import { MiniCardsList } from "../../components/MiniCardsList";
import { About } from "../../components/About";
import { Footer } from "../../components/Footer";

export const Headphones = () => {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Header />
          <div className={styles.row}></div>
          <h1 className={clsx(styles.title, "h2")}>Headphones</h1>
        </div>
      </header>
      <main className={styles.main}>
        <div className={styles.mainContent}>
          <section></section>
          <ProductCard
            isNew
            title={"XX99 Mark II Headphones"}
            description={
              "The new XX99 Mark II headphones is the pinnacle of pristine audio. It redefines your premium headphone experience by reproducing the balanced depth and precision of studio-quality sound."
            }
            imageUrl={
              "../../../src/assets/shared/desktop/image-xx99-mark-two-headphones.jpg"
            }
          />
          <ProductCard
            imagePosition={"right"}
            title={"XX99 Mark I Headphones"}
            description={
              "As the gold standard for headphones, the classic XX99 Mark I offers detailed and accurate audio reproduction for audiophiles, mixing engineers, and music aficionados alike in studios and on the go."
            }
            imageUrl={
              "../../../src/assets/shared/desktop/image-xx99-mark-one-headphones.jpg"
            }
          />
          <ProductCard
            title={"XX59 Headphones"}
            description={
              "Enjoy your audio almost anywhere and customize it to your specific tastes with the XX59 headphones. The stylish yet durable versatile wireless headset is a brilliant companion at home or on the move."
            }
            imageUrl={
              "../../../src/assets/shared/desktop/image-xx59-headphones.jpg"
            }
          />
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
