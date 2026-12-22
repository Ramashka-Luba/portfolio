import s from './Home.module.scss';
import homePhoto from "../../../assets/images/homePhoto.png";
import decor1 from "../../../assets/images/decor/decor1.png";
import decor2 from "../../../assets/images/decor/decor2.png";
import decor3 from "../../../assets/images/decor/decor3.png";
import decor4 from "../../../assets/images/decor/decor4.png";
import decor5 from "../../../assets/images/decor/decor5.png";
import decor6 from "../../../assets/images/decor/decor6.png";
import decor7 from "../../../assets/images/decor/decor7.png";
import decor8 from "../../../assets/images/decor/decor8.png";
import decor9 from "../../../assets/images/decor/decor9.png";
import decor10 from "../../../assets/images/decor/decor10.png";
import CVLUBA from "../../../assets/documents/CVLUBA.pdf";
import {useState} from "react";
import {TitleH2} from "../../compoments/titleH2/TitleH2";
import { Typewriter } from 'react-simple-typewriter';
import {Button} from "../../compoments/button/Button";
import {type ItemsPropsType, Menu} from "../../compoments/menu/Menu";




export const Home = () => {
    const [menuActive, setMenuActive] = useState(false)

    const items: ItemsPropsType[] = [
        {value:"Home",href:"home"},
        {value:"About",href:"about"},
        {value:"Services",href:"service"},
        {value:"Portfolio",href:"portfolio"},
        {value:"Contact",href:"contact"}
    ]

    return (
        <section className={s.home} id="home">
            {/* Бургер */}
            <nav>
                <div className={s.burgerBtn} onClick={() => setMenuActive(!menuActive)}>
                    <span />
                </div>
            </nav>

            <div className={s.wrapper}>
                <div className={s.inner}>
                    <div className={s.content}>
                        <div className={s.decor}>
                            <img className={s.shape1} src={decor1} alt="shape" />
                            <img className={s.shape2} src={decor2} alt="shape" />
                            <img className={s.shape1} src={decor3} alt="shape" />
                            <img className={s.shape2} src={decor4} alt="shape" />
                            <img className={s.shape1} src={decor5} alt="shape" />
                        </div>

                        <div className={s.contentText}>
                            <div className={s.titleH2}><TitleH2 value="Hello, I’m" /></div>
                            <div className={s.name} >LUBA RAMASHKA</div>
                            <div className={s.titleH3}>
                                <Typewriter
                                    words={['Frontend Developer', 'React & TypeScript']}
                                    loop={0}
                                    cursor
                                    typeSpeed={80}
                                    deleteSpeed={50}
                                    delaySpeed={1500}
                                />
                            </div>
                            <a className={s.btn} href={CVLUBA} download="CV LUBA"><Button value="DOWNLOAD CV"/></a>
                        </div>

                        <div className={s.decor}>
                            <img className={s.shape2} src={decor6} alt="shape" />
                            <img className={s.shape1} src={decor7} alt="shape" />
                            <img className={s.shape2} src={decor8} alt="shape" />
                            <img className={s.shape1} src={decor9} alt="shape" />
                            <img className={s.shape2} src={decor10} alt="shape" />
                        </div>
                    </div>

                    <div className={s.photo}>
                        <img className={s.img} src={homePhoto} alt="photo" />
                    </div>

                </div>
            </div>

            <Menu active={menuActive} setActive={setMenuActive} items={items}/>
        </section>
    );
};