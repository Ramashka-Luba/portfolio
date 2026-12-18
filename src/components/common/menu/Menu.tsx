import s from "./Menu.module.scss";
import {Link} from "react-scroll";

export type ItemsPropsType = {
    value: string
    href: string
}
type Props = {
    items: ItemsPropsType[]
    active: boolean
    setActive: (active: boolean) => void
}

export const Menu = ({items, active, setActive}: Props) => {
    return (
        <div className={active ? `${s.menu} ${s.menuActive}` : s.menu} onClick={() => setActive(false)}>
            <div className={s.blur}/>
            <div className={s.menuContent}>
                <ul>
                    {items.map(item =>
                        <Link
                            key={item.value}
                            className={s.link}
                            to={item.href}
                            spy={true}
                            smooth={true}
                            offset={0}
                            duration={500}
                            onSetActive={() => setActive(false)}
                        >{item.value}</Link>
                    )}
                </ul>
            </div>
        </div>
    );
}