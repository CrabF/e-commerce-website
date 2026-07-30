import styles from "./HomePage.module.css";
import clsx from "clsx";
import { Link } from "react-router";
import { Button } from "../../components/Button";

export const HomePage = () => {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <section className={styles.headerSection}>
            <Link className={styles.link} to={"/"}>
              <img
                className={styles.logo}
                src="../../../src/assets/shared/desktop/logo.svg"
                alt="logo"
              />
            </Link>
            <nav>
              <ul className={clsx(styles.headerNav, "subtitle")}>
                <li>
                  <Link className={styles.link} to={"/"}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link className={styles.link} to={"/headphones"}>
                    Headphones
                  </Link>
                </li>
                <li>
                  <Link className={styles.link} to={"/speakers"}>
                    Speakers
                  </Link>
                </li>
                <li>
                  <Link className={styles.link} to={"/earphones"}>
                    Earphones
                  </Link>
                </li>
              </ul>
            </nav>
            <img
              src="../../../src/assets/shared/desktop/icon-cart.svg"
              alt="cart"
            ></img>
          </section>
          <div className={styles.row}></div>
          <section>
            <article className={styles.article}>
              <h3 className={clsx(styles.subtitle, "overline")}>new product</h3>
              <h1 className={clsx(styles.title, "h1")}>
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
        <div>
          <section></section>
          <section></section>
          <section></section>
        </div>
      </main>
      <footer></footer>
    </>
  );
};
