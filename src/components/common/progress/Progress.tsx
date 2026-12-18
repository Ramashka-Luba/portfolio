import s from "./Progress.module.scss";
import type {CSSProperties} from "react";

type Props = {
    name: string
    value: string
    style?: CSSProperties;
}

export const Progress= ( props: Props) => {
    return (
        <div className={s.progress}>
            <span className={s.name}>{props.name}</span>
            <span className={s.value}>{props.value}</span>
            <div className={s.skills} style={props.style}></div>
        </div>
    )
}