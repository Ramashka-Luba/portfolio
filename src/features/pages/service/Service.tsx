import s from "./Service.module.scss";
import {Link} from "react-scroll";
import {TitleH2} from "../../compoments/titleH2/TitleH2";
import {TitleH3} from "../../compoments/titleH3/TitleH3";
import {ServiceItem} from "../../compoments/serviceItem/ServiceItem";
import {Button} from "../../compoments/button/Button";

export const Service = () => {
    return (
        <section className={s.service} id="service">
            <div className={s.blockTop}>
                <div className={s.wrapper}>
                    <div className={s.title}>
                        <TitleH2 value="Services"/>
                    </div>
                    <TitleH3 value="What can I do for you"/>
                    <ServiceItem/>
                </div>
            </div>

            <div className={s.blockBotton}>
                <div className={s.subtitle}>
                    <TitleH3 value="Considering options for remote work and work in the office"/>
                </div>
                <Link
                    className={s.btn}
                    to="contact"
                    spy={true}
                    smooth={true}
                    offset={0}
                    duration={500}
                >
                    <Button value="WRITE ME"/>
                </Link>
            </div>
        </section>
    );
}