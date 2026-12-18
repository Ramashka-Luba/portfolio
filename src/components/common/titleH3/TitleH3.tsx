import s from "./TitleH3.module.scss";

type Props = {
    value: string
}

export const TitleH3 = (props: Props) => {
    return (
        <h3 className={s.titleH3}>
            {props.value}
        </h3>
    );
}