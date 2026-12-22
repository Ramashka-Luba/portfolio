import s from "./Input.module.scss";
import type {FieldErrors, FieldName} from "../../../common/hooks/useContactForm";

type Props = {
    label: string
    type?: string
    name: FieldName
    onChange: (field: FieldName) => void
    isTextarea?: boolean
    errors: FieldErrors
}

export const Input = ({label, type, name, onChange, isTextarea, errors}: Props) => {

    return (
        <>
            <label className={s.label}>
                <span className={s.labelText}>{label}</span>
                {isTextarea
                    ? <textarea className={s.textarea} name={name} onChange={() => {onChange(name)}}/>
                    : <input className={s.input} type={type} name={name} onChange={() => {onChange(name)}}/>
                }
            </label>

            {errors.name && <p className={s.error}>{errors.name}</p>}
        </>



    )
}