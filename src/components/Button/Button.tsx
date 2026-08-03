import styles from "./Button.module.css";
import clsx from "clsx";
import icon from "../../assets/shared/desktop/icon-arrow-right.svg";
import * as React from "react";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
  version: "primary" | "secondary" | "additional";
  withIcon?: boolean;
}

export const Button = ({ text, version, withIcon = true, ...rest }: Props) => {
  return (
    <button
      {...rest}
      className={clsx(styles.btn, "subtitle", styles[version], rest.className)}
    >
      <span className={version === "additional" ? styles["text-spec"] : ""}>
        {text}
      </span>
      {version === "additional" && withIcon && <img src={icon} alt="arrow" />}
    </button>
  );
};
