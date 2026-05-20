import { Label, Select } from 'flowbite-react'
import FormFieldError from './FormFieldError'

export interface SelectOption {
  value: string
  label: string
}

interface FormSelectProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  options: SelectOption[]
  placeholder?: string
  required?: boolean
  disabled?: boolean
  error?: string
}

export default function FormSelect({
  id,
  label,
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  required = false,
  disabled = false,
  error,
}: FormSelectProps) {
  return (
    <div className="hris-field min-w-0">
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </Label>
      <div className="hris-input">
        <Select
          id={id}
          sizing="md"
          color={error ? 'failure' : 'gray'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Select>
      </div>
      <FormFieldError message={error} />
    </div>
  )
}
