import styles from "./Footer.module.css";
import clsx from "clsx";
import { Header } from "../Header";
import { Link } from "react-router-dom";
import IconFacebook from "../../../src/assets/shared/desktop/icon-facebook.svg?react";
import IconInstagram from "../../../src/assets/shared/desktop/icon-instagram.svg?react";
import IconTwitter from "../../../src/assets/shared/desktop/icon-twitter.svg?react";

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
            <Link className={styles.link} to={"https://www.facebook.com/"}>
              <IconFacebook className={styles.img} />
            </Link>
            <Link className={styles.link} to={"https://twitter.com/"}>
              <IconTwitter className={styles.img} />
            </Link>
            <Link className={styles.link} to={"https://www.instagram.com/"}>
              <IconInstagram className={styles.img} />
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
