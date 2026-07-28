import styles from './Button.module.css';
import clsx from 'clsx';
import icon from "../../assets/shared/desktop/icon-arrow-right.svg";

interface Props {
    text: string;
    type: "primary" | "secondary" | "additional";
}

export const Button = ({text, type}: Props) => {

    return (
        <button className={clsx(styles.btn, "subtitle", styles[type])}>
            <span className={type === "additional" ? styles["text-spec"] : ""}>{text}</span>
            {type === "additional" && <img src={icon} alt="arrow"/>}
        </button>
    )
}
