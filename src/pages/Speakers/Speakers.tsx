import styles from "./Speakers.module.css";
import { Header } from "../../components/Header";
import clsx from "clsx";
import { Footer } from "../../components/Footer";
import {ProductCard} from "../../components/ProductCard";
import {MiniCardsList} from "../../components/MiniCardsList";
import {About} from "../../components/About";

export const Speakers = () => {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Header />
          <div className={styles.row}></div>
          <h1 className={clsx(styles.title, "h2")}>Speakers</h1>
        </div>
      </header>
      <main className={styles.main}>
        <div className={styles.mainContent}>
            <ProductCard
                isNew
                title={"ZX9 Speaker"}
                description={
                    "Upgrade your sound system with the all new ZX9 active speaker. It’s a bookshelf speaker system that offers truly wireless connectivity -- creating new possibilities for more pleasing and practical audio setups."
                }
                imageUrl={
                    "../../../src/assets/shared/desktop/image-zx9-speaker.jpg"
                }
            />
            <ProductCard
                imagePosition={"right"}
                title={"ZX7 Speaker"}
                description={
                    "Stream high quality sound wirelessly with minimal loss. The ZX7 bookshelf speaker uses high-end audiophile components that represents the top of the line powered speakers for home or studio use."
                }
                imageUrl={
                    "../../../src/assets/shared/desktop/image-zx7-speaker.jpg"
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
