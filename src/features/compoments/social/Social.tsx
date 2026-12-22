import s from "./Social.module.scss";
import LinkedIn from "../../../assets/images/social/LinkedIn.svg";
import Git from "../../../assets/images/social/Git.svg";
import Telegram from "../../../assets/images/social/Telegram.svg";
import Email from "../../../assets/images/social/Email.svg";
import Instagram from "../../../assets/images/social/Instagram.svg";

type SocialsType = {
    id: number;
    href: string
    src: string
    alt: string
}

const socials: SocialsType[] = [
    {id: 1, href: 'https://www.linkedin.com/in/liubou-ramashka-9b703519a/', src: LinkedIn, alt: 'Linked In' },
    {id: 2, href: 'https://github.com/Ramashka-Luba', src: Git, alt: 'Linked In' },
    {id: 3, href: 'https://t.me/Ramashka_Luba', src: Telegram, alt: 'Telegram' },
    {id: 4, href: 'mailto:lromashko911@gmail.com', src: Email, alt: 'Email' },
    {id: 5, href: 'https://www.instagram.com/ramashka_luba/', src: Instagram, alt: 'Instagram' },
]

export const Social = () => {
    return (
        <div className={s.social}>
            {socials.map(social => (
                <a className={s.socialLink} href={social.href} key={social.id} target='_blank'>
                    <img src={social.src} alt={social.alt} className={s.socialIcon} />
                </a>
                ))}
         </div>
    );
};
