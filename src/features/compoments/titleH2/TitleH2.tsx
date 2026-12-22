import s from "./TitleH2.module.scss";

type Props = {
    value: string;
}

export const TitleH2 = ({value}: Props) => {
    return (
        <h2 className={s.titleH2}>
            {value}
        </h2>
    );
}
