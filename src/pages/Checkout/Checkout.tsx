import styles from "./Checkout.module.css";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import clsx from "clsx";
import { Button } from "../../components/Button";
import { useNavigate } from "react-router-dom";
import { BaseInput } from "./components/TextInput";
import { useState } from "react";

export const Checkout = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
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
            <form action="" className={clsx(styles.form)}>
              <h2 className={clsx("h3", styles.title)}>Checkout</h2>
              <div className={styles.block}>
                <h3 className={clsx("subtitle", styles.blockName)}>
                  Billing Details
                </h3>
                <div>
                  <div className={styles.billingInfo}>
                    <BaseInput
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      label={"Name"}
                      placeholder={"Enter your name"}
                      type={"text"}
                    />
                    <BaseInput
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      label={"Email Address"}
                      placeholder={"alexei@mail.com"}
                      type={"email"}
                    />
                    <BaseInput
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      label={"Phone Number"}
                      placeholder={"+1 202-555-0136"}
                      type={"tel"}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.block}>
                <h3 className={clsx("subtitle", styles.blockName)}>
                  Shipping info
                </h3>
                <div>
                  <div className={styles.billingInfo}>
                    <BaseInput
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      label={"Address"}
                      placeholder={"1137 Williams Avenue"}
                      type={"text"}
                    />
                    <BaseInput
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      label={"ZIP Code"}
                      placeholder={"10001"}
                      type={"number"}
                    />
                    <BaseInput
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      label={"City"}
                      placeholder={"New York"}
                      type={"text"}
                    />
                    <BaseInput
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      label={"Country"}
                      placeholder={"United States"}
                      type={"text"}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.block}>
                <h3 className={clsx("subtitle", styles.blockName)}>
                  Payment details
                </h3>
                <div>
                  <div className={styles.billingInfo}>
                    <BaseInput
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      label={"e-Money Number"}
                      placeholder={"238521993"}
                      type={"number"}
                    />
                    <BaseInput
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      label={"e-Money PIN"}
                      placeholder={"6891"}
                      type={"number"}
                    />
                  </div>
                </div>
              </div>
            </form>

            {/*<CartModal onClose={() => {}} />*/}
          </div>
        </div>
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
};
