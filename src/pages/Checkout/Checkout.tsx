import styles from "./Checkout.module.css";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import clsx from "clsx";
import { Button } from "../../components/Button";
import { useNavigate } from "react-router-dom";
import { BaseInput } from "./components/TextInput";
import { useState } from "react";
import { Cart } from "../../components/Cart";
import { useForm } from "react-hook-form";
import { RadioGroup } from "./components/RadioGroup";

interface Inputs {
  name: string;
  email: string;
  phone: string;
  address: string;
  zipCode: string;
  city: string;
  country: string;
  eMoneyNumber: string;
  eMoneyPin: string;
}

export type PaymentMethod = "e-Money" | "Cash on Delivery";

export const Checkout = () => {
  const navigate = useNavigate();
  const { register } = useForm<Inputs>();
  const [radioCheck, setRadioCheck] = useState<PaymentMethod>("e-Money");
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
          <div className={styles.mainContentContainer}>
            <form action="" className={clsx(styles.form)}>
              <h2 className={clsx("h3", styles.title)}>Checkout</h2>
              <div className={styles.block}>
                <h3 className={clsx("subtitle", styles.blockName)}>
                  Billing Details
                </h3>
                <div className={styles.billingInfo}>
                  <BaseInput
                    {...register("name")}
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

              <div className={styles.block}>
                <h3 className={clsx("subtitle", styles.blockName)}>
                  Shipping info
                </h3>

                <div className={styles.shippingInfo}>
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

              <div className={styles.block}>
                <h3 className={clsx("subtitle", styles.blockName)}>
                  Payment details
                </h3>
                <div className={styles.paymentMethod}>
                  <span className={clsx(styles.label, "body")}>
                    Payment Method
                  </span>
                  <div className={styles.radioBtns}>
                    <RadioGroup
                      name="paymentMethod"
                      value={"e-Money"}
                      checked={radioCheck === "e-Money"}
                      onChange={() => setRadioCheck("e-Money")}
                    />
                    <RadioGroup
                      name="paymentMethod"
                      value={"Cash on Delivery"}
                      checked={radioCheck === "Cash on Delivery"}
                      onChange={() => setRadioCheck("Cash on Delivery")}
                    />
                  </div>
                </div>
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
            </form>
            <Cart slug={"/checkout"} />
          </div>
        </div>
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
};
