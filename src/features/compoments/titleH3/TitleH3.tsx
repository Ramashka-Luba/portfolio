import s from "./TitleH3.module.scss";

type Props = {
    value: string
}

export const TitleH3 = ({value}: Props) => {
    return (
        <h3 className={s.titleH3}>
            {value}
        </h3>
    );
}