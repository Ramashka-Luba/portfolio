import s from "./Contact.module.scss";
import {TitleH2} from "../../common/titleH2/TitleH2";
import {Button} from "../../common/button/Button";
import {Input} from "../../common/input/Input";
import {ContactParticles} from "../../common/contactParticles/ContactParticles";

export const Contact = () => {

    return (
        <section className={s.contact} id="contact">
            <div className={s.wrapper}>
                <div className={s.leftBlog}>
                    <ContactParticles/>
                    <div className={s.content}>
                        <TitleH2 value="Get In Touch" />
                        <form action="" className={s.form}>
                            <Input label="Name" type="text" name="name" />
                            <Input label="Email" type="email" name="email" />
                            <Input label="Phone" type="tel" name="phone" />
                            <label>
                                <span className={s.label}>Message</span>
                                <textarea className={s.textarea} name="comment" />
                            </label>
                            <Button value="SEND MESSAGE" type="submit" />
                        </form>
                    </div>
                </div>
                <div className={s.rightBlog}>
                    <span>CONTACT</span>
                </div>
            </div>
        </section>
    );
};
