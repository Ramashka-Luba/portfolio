import s from "./PortfolioItem.module.scss";
import Photo1 from "../../../assets/images/portfolio/project1.jpg";
// import Photo2 from "../../../assets/images/portfolio/project2.jpg";
// import Photo5 from "../../../assets/images/portfolio/project5.jpg";
// import Photo3 from "../../../assets/images/portfolio/project3.jpg";

type ItemsType = {
    id: number
    href: string,
    src: string,
    alt: string,
    title: string,
    text: string,
}

const items: ItemsType[] = [
    {
        id: 1,
        href: 'https://tmdb-kinopoisk-rosy.vercel.app/',
        src: Photo1,
        alt: 'Photo1',
        title: "Movie Discovery & Search Platform",
        text: 'This is a responsive web application for searching and exploring movies, integrated with an external REST API (TMDB). I developed the frontend using React, TypeScript, and Redux Toolkit (RTK Query) for state management and API data fetching. Implemented movie search, category browsing, sorting, and filtering by genre and rating, as well as routing with React Router'
    }
]

export const PortfolioItem = () => {
    return (
        <>
            {items.map(item => (
                <div key={item.id} className={s.portfolioItem}>
                    <a href={item.href} className={s.link} target='_blank'>
                        <img className={s.photo} src={item.src} alt={item.alt}/>
                    </a>
                    <div className={s.title}>{item.title}</div>
                    <p className={s.text}>{item.text}</p>
                </div>
            ))}
        </>
    );
}