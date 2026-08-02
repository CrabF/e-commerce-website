import styles from "./About.module.css";
import clsx from "clsx";

export const About = () => {
  return (
    <section>
      <article className={styles.descriptionBlock}>
        <div className={styles.descriptionBlockContent}>
          <h2 className={clsx(styles.text, "h2")}>
            Bringing you the <mark className={styles.mark}>best</mark> audio
            gear
          </h2>
          <p className={clsx(styles.description, "body")}>
            Located at the heart of New York City, Audiophile is the premier
            store for high end headphones, earphones, speakers, and audio
            accessories. We have a large showroom and luxury demonstration rooms
            available for you to browse and experience a wide range of our
            products. Stop by our store to meet some of the fantastic people who
            make Audiophile the best place to buy your portable audio equipment.
          </p>
        </div>
        <figure className={styles.figure} />
      </article>
    </section>
  );
};
