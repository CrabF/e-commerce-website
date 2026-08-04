import styles from "./Footer.module.css";
import clsx from "clsx";
import { Header } from "../Header";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <section className={styles.footerContent}>
        <Header withCart={false} />
        <div className={styles.about}>
          <p className={clsx(styles.text, "body", styles.aboutContent)}>
            Audiophile is an all in one stop to fulfill your audio needs. We're
            a small team of music lovers and sound specialists who are devoted
            to helping you get the most out of personal audio. Come and visit
            our demo facility - we’re open 7 days a week.
          </p>
          <ul className={styles.links}>
            <Link to={"https://www.facebook.com/"}>
              <img
                className={styles.link}
                src="../../../src/assets/shared/desktop/icon-facebook.svg"
                alt="facebook"
              />
            </Link>
            <Link to={"https://twitter.com/"}>
              <img
                className={styles.link}
                src="../../../src/assets/shared/desktop/icon-twitter.svg"
                alt="twitter"
              />
            </Link>
            <Link to={"https://www.instagram.com/"}>
              <img
                className={styles.link}
                src="../../../src/assets/shared/desktop/icon-instagram.svg"
                alt="instagram"
              />
            </Link>
          </ul>
        </div>
        <p className={clsx(styles.text, "body")}>
          Copyright 2026. All Rights Reserved
        </p>
      </section>
    </footer>
  );
};
