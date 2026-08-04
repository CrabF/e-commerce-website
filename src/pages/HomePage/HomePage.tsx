import styles from "./HomePage.module.css";
import clsx from "clsx";
import { Button } from "../../components/Button";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { About } from "../../components/About";
import { MiniCardsList } from "../../components/MiniCardsList";
import { useNavigate } from "react-router-dom";

export const HomePage = () => {
  const navigate = useNavigate();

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
                onClick={() => navigate("/product/xx99-mark-two-headphones")}
              />
            </article>
          </section>
        </div>
      </header>
      <main className={styles.main}>
        <div className={styles.mainContent}>
          <section className={styles.miniCardsList}>
            <MiniCardsList />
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
                  className={clsx(styles.btn, styles.btnSpec)}
                  text={"see product"}
                  version={"secondary"}
                  onClick={() => navigate("/product/zx9-speaker")}
                />
              </div>
            </article>
            <article className={styles.additionalCard}>
              <h3 className={clsx(styles.text, "h4")}>ZX7 speaker</h3>
              <Button
                className={styles.btn}
                text={"see product"}
                version={"secondary"}
                onClick={() => navigate("/product/zx7-speaker")}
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
                  onClick={() => navigate("/product/yx1-earphones")}
                />
              </article>
            </article>
          </section>
          <About />
        </div>
      </main>
      <Footer />
    </>
  );
};
