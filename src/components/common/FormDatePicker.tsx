import { Label, TextInput } from 'flowbite-react'
import FormFieldError from './FormFieldError'

interface FormDatePickerProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  required?: boolean
  disabled?: boolean
  error?: string
  max?: string
  min?: string
}

export default function FormDatePicker({
  id,
  label,
  value,
  onChange,
  required = false,
  disabled = false,
  error,
  max,
  min,
}: FormDatePickerProps) {
  return (
    <div className="hris-field min-w-0">
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </Label>
      <div className="hris-input">
        <TextInput
          id={id}
          type="date"
          sizing="md"
          color={error ? 'failure' : 'gray'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          max={max}
          min={min}
        />
      </div>
      <FormFieldError message={error} />
    </div>
  )
}
