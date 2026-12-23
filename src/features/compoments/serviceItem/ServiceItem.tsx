import s from "./ServiceItem.module.scss";
import {Cascade} from "@awesome-reveal/react";
import ReactIcons from "../../../assets/images/serviceIcon/reactIcon.svg";
import CodeIcons from "../../../assets/images/serviceIcon/codeIcon.svg";
import DesktopIcon from "../../../assets/images/serviceIcon/desktopIcon.svg";
import Checkmark from "../../../assets/images/serviceIcon/checkmark.svg";
import DataMigration from "../../../assets/images/serviceIcon/dataMigration.svg";

type ServiceItemType = {
    id: number
    src: string
    alt: string
    text: string
}

const services: ServiceItemType[] = [
    {
        id: 1,
        src: ReactIcons, alt: 'react icons',
        text: 'I build modern SPAs and web applications with React and TypeScript. I design component architecture, set up state management (Redux Toolkit, RTK Query), configure routing (React Router), and integrate REST APIs and WebSockets',
    },
    {
        id: 2,
        src: CodeIcons, alt: 'code icons',
        text: 'I craft responsive, cross-browser, and semantic interfaces following Mobile First and Pixel Perfect principles. I work with SCSS, Material UI, styled-components, SVG, and smooth animations, and document UI components in Storybook',
    },
    {
        id: 3,
        src: DesktopIcon, alt: 'desktop icon',
        text: 'I work seamlessly with design mockups in Figma, Zeplin, and Photoshop. I map out intuitive user flows, handle interactive element states, and translate designs into clean, maintainable code with close attention to detail',
    },
    {
        id: 4,
        src: DataMigration, alt: 'data migration icon',
        text: 'I build complex forms with multi-step validation (React Hook Form) and implement client-side caching, pagination, filtering, and real-time data exchange via WebSockets (Socket.IO)',
    },
    {
        id: 5,
        src: Checkmark, alt: 'checkmark icon',
        text: 'I write strongly typed, maintainable code in TypeScript, configure project builds with Vite, cover business logic and components with Vitest tests, and follow consistent ESLint and Prettier standards',
    },
]


export const ServiceItem = () => {
    return (
        <div className={s.wrapper}>
            <Cascade
                keyframes={[
                    {opacity: 0, translate: "0 -80px", easing: "ease-in"},
                    {opacity: 1, translate: "0 8px", offset: 0.6, easing: "ease-out"},
                    {opacity: 1, translate: "0 0"},

                ]}
                style={{display: 'flex', gap: '30px', alignItems: 'start', justifyContent: 'space-between'}}
            >
                {services.map(service => (
                    <div key={service.id} className={s.serviceItem}>
                        <img className={s.icon} src={service.src} alt={service.alt}/>
                        <p className={s.text}>{service.text}</p>
                    </div>
                ))}
            </Cascade>
        </div>

    )
}