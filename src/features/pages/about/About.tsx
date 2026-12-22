import s from "./About.module.scss";
import { Reveal } from '@awesome-reveal/react';
import {TitleH2} from "../../compoments/titleH2/TitleH2";
import {TitleH3} from "../../compoments/titleH3/TitleH3";
import {Progress} from "../../compoments/progress/Progress";
import {Social} from "../../compoments/social/Social";

export const About = () => {
    return (
        <section className={s.about} id="about">
            <div className={s.wrapper}>
                <div className={s.leftBlog}>
                    <Reveal from={{ opacity: 0, y: 60 }} duration={1400} delay={500}>
                        <div className={s.contentLeftBlog}>
                            <TitleH2 value="About Me" />
                            <div className={s.titleH3}>
                                <TitleH3 value="I’m FRONTEND Developer" />
                            </div>
                            <p className={s.text}>
                                Hi! My name is Lyuba, and I’m a Frontend Developer. I build modern web applications and user interfaces with React and TypeScript, paying equal attention to architecture, application logic, and pixel-accurate visual implementation.
                            </p>
                            <p className={s.text}>
                                My core stack includes React, TypeScript, JavaScript, Redux Toolkit (including RTK Query), and React Router. I work with REST APIs and WebSockets (Socket.IO), configure builds with Vite, and document components in Storybook. With a strong background in markup and styling, I build responsive, cross-browser, and semantic interfaces using SCSS, Material UI, styled-components, SVG, and animations, and I’m comfortable translating designs from Figma, Zeplin, Photoshop, and CorelDRAW into clean code.
                            </p>
                            <p className={s.text}>
                                I’m constantly growing as a developer, keeping up with modern frontend practices, and improving my English. I’m looking for a project or full-time role on a strong team with interesting product challenges. I’d be excited to become part of your team!
                            </p>
                            <Social/>
                        </div>
                    </Reveal>
                </div>

                <div className={s.rightBlog}>
                    <Reveal from={{ opacity: 0, y: 60 }} duration={1400} delay={500} style={{ width: '100%', flexShrink: 0 }}>
                        <div className={s.contentRightBlog}>
                            <TitleH2 value="My Skills" />
                            <Progress/>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}