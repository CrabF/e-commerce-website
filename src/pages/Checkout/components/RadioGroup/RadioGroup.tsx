import styles from "./RadioGroup.module.css";
import * as React from "react";
import type { PaymentMethod } from "../../Checkout";

interface Props {
  name: string;
  checked: boolean;
  value: PaymentMethod;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const RadioGroup = ({ value, onChange, checked, name }: Props) => {
  return (
    <label className={styles.label}>
      <input
        name={name}
        checked={checked}
        value={value}
        type="radio"
        onChange={onChange}
      />
      <span className={styles.radio} />
      <span className={styles.text}>{value}</span>
    </label>
  );
};
