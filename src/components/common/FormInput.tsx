import { Label, TextInput } from 'flowbite-react'
import FormFieldError from './FormFieldError'

interface FormInputProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  type?: 'text' | 'email' | 'tel' | 'number'
  placeholder?: string
  required?: boolean
  disabled?: boolean
  error?: string
  readOnly?: boolean
}

export default function FormInput({
  id,
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  required = false,
  disabled = false,
  error,
  readOnly = false,
}: FormInputProps) {
  return (
    <div className="hris-field min-w-0">
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </Label>
      <div className="hris-input">
        <TextInput
          id={id}
          type={type}
          sizing="md"
          color={error ? 'failure' : 'gray'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
        />
      </div>
      <FormFieldError message={error} />
    </div>
  )
}
