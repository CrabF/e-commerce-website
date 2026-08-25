import styles from "./Checkout.module.css";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import clsx from "clsx";
import { Button } from "../../components/Button";
import { useNavigate } from "react-router-dom";
import { BaseInput } from "./components/TextInput";
import { Cart } from "../../components/Cart";
import { Controller, useForm } from "react-hook-form";
import { RadioGroup } from "./components/RadioGroup";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { SuccessDisplay } from "./components/SuccessDisplay";
import { useState } from "react";
import { Modal } from "../../components/Modal";

const schema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.email({ message: "Invalid email address" }),
  phone: z
    .string()
    .min(10, { message: "Phone number must be at least 10 digits" }),
  address: z
    .string()
    .min(10, { message: "Address must be at least 10 characters" }),
  zipCode: z.string().min(5, { message: "Zip code must be at least 5 digits" }),
  city: z.string().min(2, { message: "City must be at least 2 characters" }),
  country: z
    .string()
    .min(2, { message: "Country must be at least 2 characters" }),
  eMoneyNumber: z
    .string()
    .min(10, { message: "e-Money number must be at least 10 digits" }),
  eMoneyPin: z
    .string()
    .min(4, { message: "e-Money PIN must be at least 4 digits" }),
  paymentMethod: z.enum(["e-Money", "Cash on Delivery"], {}),
});

type CheckoutInputs = z.infer<typeof schema>;

export const Checkout = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm<CheckoutInputs>({
    resolver: zodResolver(schema),
  });

  const [openModal, setOpenModal] = useState(false);

  const onSubmit = () => {
    setOpenModal(true);
  };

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
          />
          <div className={styles.mainContentContainer}>
            <form className={clsx(styles.form)}>
              <h2 className={clsx("h3", styles.title)}>Checkout</h2>
              <div className={styles.block}>
                <h3 className={clsx("subtitle", styles.blockName)}>
                  Billing Details
                </h3>
                <div className={styles.billingInfo}>
                  <BaseInput
                    {...register("name")}
                    label={"Name"}
                    placeholder={"Enter your name"}
                    type={"text"}
                    error={errors.name?.message}
                  />
                  <BaseInput
                    {...register("email")}
                    label={"Email Address"}
                    placeholder={"alexei@mail.com"}
                    type={"email"}
                    error={errors.email?.message}
                  />
                  <BaseInput
                    {...register("phone")}
                    label={"Phone Number"}
                    placeholder={"+1 202-555-0136"}
                    type={"tel"}
                    error={errors.phone?.message}
                  />
                </div>
              </div>
              <div className={styles.block}>
                <h3 className={clsx("subtitle", styles.blockName)}>
                  Shipping info
                </h3>
                <div className={styles.shippingInfo}>
                  <BaseInput
                    {...register("address")}
                    label={"Address"}
                    placeholder={"1137 Williams Avenue"}
                    type={"text"}
                    error={errors.address?.message}
                  />
                  <BaseInput
                    {...register("zipCode")}
                    label={"ZIP Code"}
                    placeholder={"10001"}
                    type={"number"}
                    error={errors.zipCode?.message}
                  />
                  <BaseInput
                    {...register("city")}
                    label={"City"}
                    placeholder={"New York"}
                    type={"text"}
                    error={errors.city?.message}
                  />
                  <BaseInput
                    {...register("country")}
                    label={"Country"}
                    placeholder={"United States"}
                    type={"text"}
                    error={errors.country?.message}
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
                    <Controller
                      name="paymentMethod"
                      control={control}
                      defaultValue="e-Money"
                      render={({ field }) => (
                        <>
                          <RadioGroup
                            name={field.name}
                            value={"e-Money"}
                            checked={field.value === "e-Money"}
                            onChange={() => field.onChange("e-Money")}
                          />
                          <RadioGroup
                            name={field.name}
                            value={"Cash on Delivery"}
                            checked={field.value === "Cash on Delivery"}
                            onChange={() => field.onChange("Cash on Delivery")}
                          />
                        </>
                      )}
                    ></Controller>
                  </div>
                </div>
                <div className={styles.billingInfo}>
                  <BaseInput
                    {...register("eMoneyNumber")}
                    label={"e-Money Number"}
                    placeholder={"238521993"}
                    type={"number"}
                    error={errors.eMoneyNumber?.message}
                  />
                  <BaseInput
                    {...register("eMoneyPin")}
                    label={"e-Money PIN"}
                    placeholder={"6891"}
                    type={"number"}
                    error={errors.eMoneyPin?.message}
                  />
                </div>
              </div>
            </form>
            <Cart onSubmit={handleSubmit(onSubmit)} slug={"/checkout"} />
          </div>
        </div>
      </main>
      <footer>
        <Footer />
      </footer>
      {openModal && (
        <Modal
          onClose={() => setOpenModal(false)}
          children={<SuccessDisplay onClose={() => setOpenModal(false)} />}
        ></Modal>
      )}
    </>
  );
};
