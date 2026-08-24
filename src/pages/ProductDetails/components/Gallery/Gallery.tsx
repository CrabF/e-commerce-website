import styles from "./Gallery.module.css";

interface Props {
  thumbnails: string[];
  mainImage: string;
}

export const Gallery = ({ mainImage, thumbnails }: Props) => {
  return (
    <div className={styles.gallery}>
      <div className={styles.thumbnails}>
        {thumbnails.map((thumbnail, index) => (
          <img className={styles.img} key={index} src={thumbnail} alt="image" />
        ))}
      </div>
      <img className={styles.img} src={mainImage} alt="image" />
    </div>
  );
};
