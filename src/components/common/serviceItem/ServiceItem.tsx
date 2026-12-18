import s from "./ServiceItem.module.scss";
import type {CSSProperties} from "react";

type Props = {
    style?: CSSProperties;
    src: string
    alt: string
    text: string
}


export const ServiceItem= ( props: Props) => {
    return (
        <div className={s.serviceItem} style={props.style}>
            <img className={s.icon} src={props.src} alt={props.alt}/>
            <p className={s.text}>{props.text}</p>
        </div>
    )
}