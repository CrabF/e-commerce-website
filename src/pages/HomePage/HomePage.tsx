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
        <div className={styles.mainContent}>
          <section>
            <ul className={styles.productsList}>
              <li className={styles.product}>
                <img
                  className={styles.productImage}
                  src="../../../src/assets/cart/image-xx99-mark-one-headphones.png"
                  alt={"headphones"}
                />
                <h3 className={clsx(styles.title, "h6")}>Headphones</h3>
                <Button text={"shop"} version={"additional"}></Button>
              </li>
              <li className={styles.product}>
                <img
                  className={styles.productImage}
                  src="../../../src/assets/cart/image-zx9-speaker.png"
                  alt={"speakers"}
                />
                <h3 className={clsx(styles.title, "h6")}>Speakers</h3>
                <Button text={"shop"} version={"additional"}></Button>
              </li>
              <li className={styles.product}>
                <img
                  className={styles.productImage}
                  src="../../../src/assets/cart/image-yx1-earphones.png"
                  alt={"earphones"}
                />
                <h3 className={clsx(styles.title, "h6")}>Earphones</h3>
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
                <h2 className={clsx(styles.title, "h1")}>Zx9 Speaker</h2>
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
              <h3 className={clsx(styles.title, "h4")}>ZX7 speaker</h3>
              <Button
                className={styles.btn}
                text={"see product"}
                version={"secondary"}
              />
            </article>
            <article className={styles.miniCards}>
              <figure className={styles.figureCard} />
              <article className={styles.miniCard}>
                <h3 className={clsx(styles.title, "h4")}>YX1 Earphones</h3>
                <Button
                  className={styles.btn}
                  text={"see product"}
                  version={"secondary"}
                />
              </article>
            </article>
          </section>
          <section>
            <article className={styles.descriptionBlock}>
              <div className={styles.descriptionBlockContent}>
                <h2 className={clsx(styles.title, "h2")}>
                  Bringing you the <mark className={styles.mark}>best</mark>{" "}
                  audio gear
                </h2>
                <p className={clsx(styles.description, "body")}>
                  Located at the heart of New York City, Audiophile is the
                  premier store for high end headphones, earphones, speakers,
                  and audio accessories. We have a large showroom and luxury
                  demonstration rooms available for you to browse and experience
                  a wide range of our products. Stop by our store to meet some
                  of the fantastic people who make Audiophile the best place to
                  buy your portable audio equipment.
                </p>
              </div>
              <figure className={styles.figure} />
            </article>
          </section>
        </div>
      </main>
      <footer className={styles.footer}>
        <section className={styles.footerContent}>
          <nav className={styles.headerSection}>
            <Link className={styles.link} to={"/"}>
              <img
                className={styles.logo}
                src="../../../src/assets/shared/desktop/logo.svg"
                alt="logo"
              />
            </Link>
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
          <div className={styles.about}>
            <p className={clsx(styles.description, "body", styles.aboutContent)}>
              Audiophile is an all in one stop to fulfill your audio needs.
              We're a small team of music lovers and sound specialists who are
              devoted to helping you get the most out of personal audio. Come
              and visit our demo facility - we’re open 7 days a week.
            </p>
            <ul className={styles.links}>
              <img className={styles.link} src="../../../src/assets/shared/desktop/icon-facebook.svg" alt="facebook"/>
              <img className={styles.link} src="../../../src/assets/shared/desktop/icon-twitter.svg" alt="twitter"/>
              <img className={styles.link} src="../../../src/assets/shared/desktop/icon-instagram.svg" alt="instagram"/>
            </ul>
          </div>
          <p className={clsx(styles.description, "body")}>Copyright 2026. All Rights Reserved</p>
        </section>
      </footer>
    </>
  );
};
