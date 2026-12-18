import s from "./PortfolioItem.module.scss";

type Props = {
    href: string,
    src: string,
    alt: string,
    title: string,
    text: string,
}

export const PortfolioItem = (props: Props) => {
    return (
        <div className={s.portfolioItem}>
            <a href={props.href} className={s.link}>
                <img className={s.photo} src={props.src} alt={props.alt}/>  
            </a>
            <div className={s.title}>{props.title}</div>
            <p className={s.text}>{props.text}</p>
        </div>
    );
}