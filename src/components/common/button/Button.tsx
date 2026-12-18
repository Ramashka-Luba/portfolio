import s from "./Button.module.scss";

type Props = {
    type?: "button" | "submit" | "reset";
    value: string
}

export const Button = (props: Props) => {
    return (
        <button className={s.button} type={props.type}>
            <span className= {s.span}>
                {props.value}
            </span>
        </button>
    );
}