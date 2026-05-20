import { Label, Textarea } from 'flowbite-react'
import FormFieldError from './FormFieldError'

interface FormTextareaProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  required?: boolean
  disabled?: boolean
  error?: string
  rows?: number
}

export default function FormTextarea({
  id,
  label,
  value,
  onChange,
  placeholder,
  required = false,
  disabled = false,
  error,
  rows = 3,
}: FormTextareaProps) {
  return (
    <div className="hris-field min-w-0">
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </Label>
      <div className="hris-input">
        <Textarea
          id={id}
          color={error ? 'failure' : 'gray'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          rows={rows}
        />
      </div>
      <FormFieldError message={error} />
    </div>
  )
}
