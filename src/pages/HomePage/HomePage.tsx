import styles from "./HomePage.module.css";
import clsx from "clsx";
import { Button } from "../../components/Button";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import {About} from "../../components/About";

export const HomePage = () => {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Header />
          <div className={styles.row}></div>
          <section>
            <article className={styles.article}>
              <h3 className={clsx(styles.subtitle, "overline")}>new product</h3>
              <h1 className={clsx(styles.text, "h1")}>
                xx99 Mark II Headphones
              </h1>
              <p className={clsx(styles.description, "body")}>
                Experience natural, lifelike audio and exceptional build quality
                made for the passionate music enthusiast.
              </p>
              <Button
                className={styles.btn}
                version={"primary"}
                text={"see product"}
              />
            </article>
          </section>
        </div>
      </header>
      <main className={styles.main}>
        <div className={styles.mainContent}>
          <section>
            <ul className={styles.productsList}>
              <li className={styles.product}>
                <img
                  className={styles.productImage}
                  src="../../../src/assets/cart/image-xx99-mark-one-headphones.png"
                  alt={"headphones"}
                />
                <h3 className={clsx(styles.text, "h6")}>Headphones</h3>
                <Button text={"shop"} version={"additional"}></Button>
              </li>
              <li className={styles.product}>
                <img
                  className={styles.productImage}
                  src="../../../src/assets/cart/image-zx9-speaker.png"
                  alt={"speakers"}
                />
                <h3 className={clsx(styles.text, "h6")}>Speakers</h3>
                <Button text={"shop"} version={"additional"}></Button>
              </li>
              <li className={styles.product}>
                <img
                  className={styles.productImage}
                  src="../../../src/assets/cart/image-yx1-earphones.png"
                  alt={"earphones"}
                />
                <h3 className={clsx(styles.text, "h6")}>Earphones</h3>
                <Button text={"shop"} version={"additional"}></Button>
              </li>
            </ul>
          </section>
          <section className={styles.overview}>
            <article className={styles.mainCard}>
              <img
                className={styles.speaker}
                src="../../../src/assets/home/desktop/image-speaker-zx9.png"
                alt="speaker"
              />
              <img
                className={styles.circles}
                src="../../../src/assets/home/desktop/pattern-circles.svg"
                alt="circles"
              />
              <div className={styles.cardContent}>
                <h2 className={clsx(styles.text, "h1")}>Zx9 Speaker</h2>
                <p className={clsx(styles.description, "body")}>
                  Upgrade to premium speakers that are phenomenally built to
                  deliver truly remarkable sound.
                </p>
                <Button
                  className={styles.btn}
                  text={"see product"}
                  version={"secondary"}
                />
              </div>
            </article>
            <article className={styles.additionalCard}>
              <h3 className={clsx(styles.text, "h4")}>ZX7 speaker</h3>
              <Button
                className={styles.btn}
                text={"see product"}
                version={"secondary"}
              />
            </article>
            <article className={styles.miniCards}>
              <figure className={styles.figureCard} />
              <article className={styles.miniCard}>
                <h3 className={clsx(styles.text, "h4")}>YX1 Earphones</h3>
                <Button
                  className={styles.btn}
                  text={"see product"}
                  version={"secondary"}
                />
              </article>
            </article>
          </section>
          <About/>
        </div>
      </main>
      <Footer />
    </>
  );
};
