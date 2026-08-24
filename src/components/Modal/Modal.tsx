import styles from "./Modal.module.css";
import * as React from "react";
import { useEffect } from "react";
import { createPortal } from "react-dom";

interface Props {
  children: React.ReactNode;
  onClose: () => void;
}

export const Modal = ({ children, onClose }: Props) => {
  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  return createPortal(
    <div onClick={onClose} className={styles.background}>
      {children}
    </div>,
    document.querySelector("body")!,
  );
};
