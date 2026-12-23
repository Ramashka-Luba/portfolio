import {useState} from "react";

export type FieldName = 'name' | 'email' | 'phone' | 'message';
export type FieldErrors = Partial<Record<FieldName, string>>;
type FormStarus = 'idle' | 'sending' | 'sent' | 'error'
type ApiErrorResponse = {
    ok?: boolean
    error?: string
    fieldErrors?: FieldErrors
}
type Payload = Record<FieldName, string>

const API_URL = "https://feedback-form-backend1.vercel.app/sendMessage"
const REQUEST_TIMEOUT_MS = 25_000
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validatePayload = (payload: Payload): FieldErrors => {
    const errors: FieldErrors = {}

    if (payload.name.length < 2) {
        errors.name = 'Enter your name (min 2 characters)'
    }
    if (!EMAIL_REGEX.test(payload.email)) {
        errors.email = 'Enter a valid email'
    }
    if (payload.phone && payload.phone.length < 7) {
        errors.phone = 'The phone number is too short';
    }
    if (payload.message.length < 5) {
        errors.message = 'Enter a message (min 5 characters)'
    } else if (payload.message.length > 200) {
        errors.message = 'The message must not exceed 200 characters'
    }

    return errors
}

export const useContactForm = () => {
    const [status, setStatus] = useState<FormStarus>('idle')
    const [errorText, setErrorText] = useState('')
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})

    const clearFieldError = (field: FieldName) => {
        if (!fieldErrors[field]) return
        setFieldErrors((prev) => ({...prev, [field]: undefined}))
    };

    const submitHandler = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()

        const form = e.currentTarget
        const formData = new FormData(form)

        const payload: Payload = {
            name: String(formData.get('name') ?? '').trim(),
            email: String(formData.get('email') ?? '').trim(),
            phone: String(formData.get('phone') ?? '').trim(),
            message: String(formData.get('message') ?? '').trim(),
        }

        const localErrors = validatePayload(payload);

        if (Object.keys(localErrors).length > 0) {
            setStatus('error')
            setFieldErrors(localErrors)
            setErrorText('')
            return
        }

        setStatus('sending')
        setErrorText('')
        setFieldErrors({})

        const controller = new AbortController()
        const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(payload),
                signal: controller.signal,
            })

            const data: ApiErrorResponse | null = await response.json().catch(() => null)

            if (!response.ok) {
                setStatus('error')
                setFieldErrors(data?.fieldErrors ?? {})

                if (response.status >= 500) {
                    setErrorText(data?.error ?? `Server error (${response.status})`)
                } else {
                    setErrorText('')
                }
                return
            }

            setStatus('sent')
            form.reset()

        } catch (err) {
            setStatus('error')

            if (err instanceof DOMException && err.name === 'AbortError') {
                setErrorText('The server response timed out')
                return
            }
            setErrorText('Server unavailable. Check your connection and try again')
        } finally {
            window.clearTimeout(timeoutId)
        }
    }

    return {
        status,
        errorText,
        fieldErrors,
        clearFieldError,
        submitHandler
    }
}