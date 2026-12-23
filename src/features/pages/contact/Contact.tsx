import s from "./Contact.module.scss";
import {TitleH2} from "../../compoments/titleH2/TitleH2";
import {Button} from "../../compoments/button/Button";
import {Input} from "../../compoments/input/Input";
import {ContactParticles} from "../../compoments/contactParticles/ContactParticles";
import {useContactForm} from "../../../common/hooks/useContactForm";

export const Contact = () => {
    const {status, fieldErrors, clearFieldError, submitHandler, errorText} = useContactForm()

    return (
        <section className={s.contact} id="contact">
            <div className={s.wrapper}>
                <div className={s.leftBlog}>
                    <ContactParticles/>
                    <div className={s.content}>
                        <TitleH2 value="Get In Touch"/>
                        <form className={s.form} onSubmit={submitHandler} noValidate>
                            <Input
                                label="Name"
                                type="text"
                                name="name"
                                onChange={clearFieldError}
                                errors={fieldErrors}
                            />

                            <Input
                                label="Email"
                                type="email"
                                name="email"
                                onChange={clearFieldError}
                                errors={fieldErrors}
                            />

                            <Input
                                label="Phone"
                                type="tel"
                                name="phone"
                                onChange={clearFieldError}
                                errors={fieldErrors}
                            />

                            <Input
                                label="Message"
                                name="message"
                                isTextarea={true}
                                onChange={clearFieldError}
                                errors={fieldErrors}
                            />

                            {status === 'sent' && <div className={s.text}>The message was sent successfully</div>}
                            {status === 'error' && errorText && <div className={s.error}>{errorText}</div>}

                            <Button
                                value={status === 'sending' ? 'SENDING...' : 'SEND MESSAGE'}
                                type="submit"
                                disabled={status === 'sending'}
                            />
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
