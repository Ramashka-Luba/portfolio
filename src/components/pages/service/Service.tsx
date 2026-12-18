import s from "./Service.module.scss";
import ReactIcons from "./../../../assets/images/serviceIcon/reactIcon.svg";
import CodeIcons from "./../../../assets/images/serviceIcon/codeIcon.svg";
import DesktopIcon from "./../../../assets/images/serviceIcon/desktopIcon.svg";

import {Link} from "react-scroll";
import {TitleH2} from "../../common/titleH2/TitleH2";
import {TitleH3} from "../../common/titleH3/TitleH3";
import {ServiceItem} from "../../common/serviceItem/ServiceItem";
import {Button} from "../../common/button/Button";
import {Reveal} from "@awesome-reveal/react";


export const Service = () => {
    return (
        <section className={s.service} id="service">
            <div className={s.blockTop}>
                <div className={s.wrapper}>
                    <div className={s.titleH2}>
                        <TitleH2 value="Services"/>
                    </div>
                    <TitleH3 value="What can I do for you"/>
                    <div className={s.serviceContainer}>
                        <div className={s.content}>
                            <Reveal from={{ opacity: 0, x: -60 }} duration={1400} delay={300}>
                                <div className={s.seviceItem}>
                                    <ServiceItem
                                        src={ReactIcons}
                                        alt="react icons"
                                        text="I code sites and applications on React of any complexity (Node.js, NPM, Yarn, plus minimal logic in Java Script)."
                                    />
                                </div>
                            </Reveal>
                            <Reveal from={{ opacity: 0, y: 60 }} duration={1400} delay={300}>
                                <div className={s.seviceItem}>
                                    <ServiceItem
                                        src={CodeIcons}
                                        alt="code icons"
                                        text="Adaptive, cross-browser, semantic, valid layout, layout of email newsletters, Mobile first, Pixel-perfect, animation creation."
                                    />
                                </div>
                            </Reveal>
                            <Reveal from={{ opacity: 0, x: 60 }} duration={1400} delay={300}>
                                <div className={s.seviceItem}>
                                    <ServiceItem
                                        src={DesktopIcon}
                                        alt="desktop icon"
                                        text="I have proficiency in graphic software Figma, Photoshop, have practice skills in creating websites, landing pages, mobile and web applications."
                                    />
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </div>
            </div>

            <div className={s.blockBotton}>
                <div className={s.titleH3}>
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