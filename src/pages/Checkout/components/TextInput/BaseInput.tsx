import styles from "./TextInput.module.css";
import clsx from "clsx";
import * as React from "react";

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  type: "text" | "email" | "number" | "tel";
  placeholder: string;
  error?: string;
  value?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const BaseInput = ({
  onChange,
  label,
  placeholder,
  error,
  value,
  type,
  ...rest
}: Props) => {
  return (
    <div className={styles.container}>
      <label className={clsx(styles.label, "body")}>{label}</label>
      <input
        className={clsx(styles.input)}
        onChange={onChange}
        placeholder={placeholder}
        type={type}
        value={value}
        {...rest}
      />
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
};
