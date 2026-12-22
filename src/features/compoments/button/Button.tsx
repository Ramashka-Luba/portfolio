import s from "./Button.module.scss";

type Props = {
    type?: "button" | "submit" | "reset";
    value: string
    disabled?: boolean
}

export const Button = ({type, value, disabled}: Props) => {
    return (
        <button className={s.button} type={type} disabled={disabled}>
            <span className= {s.span}>
                {value}
            </span>
        </button>
    );
}