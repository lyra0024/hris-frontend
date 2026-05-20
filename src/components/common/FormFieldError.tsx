interface FormFieldErrorProps {
  message?: string
}

export default function FormFieldError({ message }: FormFieldErrorProps) {
  if (!message) return null
  return (
    <p className="form-field-error" role="alert">
      {message}
    </p>
  )
}
