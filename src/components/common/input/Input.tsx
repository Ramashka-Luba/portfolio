import s from "./Input.module.scss";

type Props = {
    label: string
    type: string
    name: string
}

export const Input = (props: Props) => {
    return (
        <label>
            <span className={s.label}>{props.label}</span>
            <input className={s.input} type={props.type} name={props.name}/>
        </label>
    );
}