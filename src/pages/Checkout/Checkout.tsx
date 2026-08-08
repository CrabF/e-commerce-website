import styles from "./Checkout.module.css";
import {Header} from "../../components/Header";
import {Footer} from "../../components/Footer";
import clsx from "clsx";
import {Button} from "../../components/Button";
import {useNavigate} from "react-router-dom";

export const Checkout = () => {
const navigate = useNavigate();
    return (
        <>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <Header />
                </div>
            </header>
            <main className={styles.main}>
                <div className={styles.mainContent}>
                    <Button
                        className={clsx(styles.btn, "body")}
                        withIcon={false}
                        text={"go back"}
                        version={"additional"}
                        onClick={() => navigate(-1)}
                    ></Button>
                    <div>
                        <div>
                            <h2>CHECKOUT</h2>
                            <form action="">
                                <div>
                                    <input type="text"/>
                                    <input type="text"/>
                                    <input type="text"/>
                                </div>
                            </form>
                        </div>
                        {/*<CartModal onClose={() => {}} />*/}
                    </div>
                </div>
            </main>
            <footer>
                <Footer />
            </footer>
        </>
    )
}