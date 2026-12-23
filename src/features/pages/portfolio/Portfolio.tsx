import s from "./Portfolio.module.scss";

import {PortfolioItem} from "../../compoments/portfolioItem/PortfolioItem";
import {Cascade} from "@awesome-reveal/react";

export const Portfolio = () => {
    return (
        <section className={s.portfolio} id="portfolio">
            <div className={s.wrapper}>
                <div className={s.leftBlog}>
                    <span>PORTFOLIO</span>
                </div>
                <div className={s.rightBlog}>
                    <Cascade
                        keyframes={[
                            {opacity: 0, translate: "0 -80px", easing: "ease-in"},
                            {opacity: 1, translate: "0 8px", offset: 0.6, easing: "ease-out"},
                            {opacity: 1, translate: "0 0"},
                        ]}
                        style={{display: 'flex', gap: '30px'}}
                    >
                        <PortfolioItem/>

                    </Cascade>
                </div>
            </div>
        </section>
    );
}