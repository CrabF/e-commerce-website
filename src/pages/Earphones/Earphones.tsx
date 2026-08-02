import styles from "./Earphones.module.css";
import {Header} from "../../components/Header";
import clsx from "clsx";
import {ProductCard} from "../../components/ProductCard";
import {MiniCardsList} from "../../components/MiniCardsList";
import {About} from "../../components/About";
import {Footer} from "../../components/Footer";

export const Earphones = () => {
    return (
        <>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <Header />
                    <div className={styles.row}></div>
                    <h1 className={clsx(styles.title, "h2")}>Earphones</h1>
                </div>
            </header>
            <main className={styles.main}>
                <div className={styles.mainContent}>
                    <ProductCard
                        isNew
                        title={"YX1 wireless earphones"}
                        description={
                            "Tailor your listening experience with bespoke dynamic drivers from the new YX1 Wireless Earphones. Enjoy incredible high-fidelity sound even in noisy environments with its active noise cancellation feature."
                        }
                        imageUrl={
                            "../../../src/assets/shared/desktop/image-category-thumbnail-earphones.png"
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
    )
}