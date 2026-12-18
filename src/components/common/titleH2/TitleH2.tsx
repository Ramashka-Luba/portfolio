import s from "./TitleH2.module.scss";

type Props = {
    value: string;
}

export const TitleH2 = (props: Props) => {
    return (
        <h2 className={s.titleH2}>
            {props.value}
        </h2>
    );
}
