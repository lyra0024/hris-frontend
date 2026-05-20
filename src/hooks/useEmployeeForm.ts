import { useCallback, useMemo, useState } from 'react'
import type { Designation, Employee, EmployeeFormData } from '../types/employee'
import {
  type FormErrors,
  scrollToFirstError,
  validateEmployeeForm,
} from '../utils/validation'

export const emptyEmployeeForm = (): EmployeeFormData => ({
  first_name: '',
  last_name: '',
  email: '',
  phone_number: '',
  gender: '',
  date_of_birth: '',
  department_id: '',
  designation_id: '',
  employment_type_id: '',
  joining_date: '',
  status: 'active',
  profile_photo: '',
  address: '',
  emergency_contact_name: '',
  emergency_contact_number: '',
})

export function employeeToFormData(employee: Employee): EmployeeFormData {
  return {
    first_name: employee.first_name,
    last_name: employee.last_name,
    email: employee.email,
    phone_number: employee.phone_number,
    gender: employee.gender,
    date_of_birth: employee.date_of_birth?.split('T')[0] ?? '',
    department_id: String(employee.department_id),
    designation_id: String(employee.designation_id),
    employment_type_id: String(employee.employment_type_id),
    joining_date: employee.joining_date?.split('T')[0] ?? '',
    status: employee.status,
    profile_photo: employee.profile_photo ?? '',
    address: employee.address ?? '',
    emergency_contact_name: employee.emergency_contact_name ?? '',
    emergency_contact_number: employee.emergency_contact_number ?? '',
  }
}

export function formDataToPayload(data: EmployeeFormData) {
  return {
    first_name: data.first_name.trim(),
    last_name: data.last_name.trim(),
    email: data.email.trim().toLowerCase(),
    phone_number: data.phone_number.trim(),
    gender: data.gender,
    date_of_birth: data.date_of_birth,
    department_id: Number(data.department_id),
    designation_id: Number(data.designation_id),
    employment_type_id: Number(data.employment_type_id),
    joining_date: data.joining_date,
    status: data.status,
    profile_photo: data.profile_photo || null,
    address: data.address.trim(),
    emergency_contact_name: data.emergency_contact_name.trim(),
    emergency_contact_number: data.emergency_contact_number.trim(),
  }
}

interface UseEmployeeFormOptions {
  designations?: Designation[]
}

export function useEmployeeForm(
  initial?: EmployeeFormData,
  options: UseEmployeeFormOptions = {},
) {
  const { designations = [] } = options
  const [formData, setFormData] = useState<EmployeeFormData>(
    initial ?? emptyEmployeeForm(),
  )
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const validateOptions = useMemo(() => ({ designations }), [designations])

  const applyValidation = useCallback(
    (data: EmployeeFormData) => {
      setErrors(validateEmployeeForm(data, validateOptions))
    },
    [validateOptions],
  )

  const updateField = useCallback(
    <K extends keyof EmployeeFormData>(
      field: K,
      value: EmployeeFormData[K],
    ) => {
      setFormData((prev) => {
        const next = { ...prev, [field]: value }
        if (submitted) {
          applyValidation(next)
        }
        return next
      })
    },
    [submitted, applyValidation],
  )

  const updateFields = useCallback(
    (patch: Partial<EmployeeFormData>) => {
      setFormData((prev) => {
        const next = { ...prev, ...patch }
        if (submitted) {
          applyValidation(next)
        }
        return next
      })
    },
    [submitted, applyValidation],
  )

  const validateForm = useCallback((): boolean => {
    setSubmitted(true)
    const validationErrors = validateEmployeeForm(formData, validateOptions)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      scrollToFirstError(validationErrors)
      return false
    }
    return true
  }, [formData, validateOptions])

  const setFormErrors = useCallback((next: FormErrors) => {
    setSubmitted(true)
    setErrors(next)
    scrollToFirstError(next)
  }, [])

  const clearErrors = useCallback(() => {
    setErrors({})
    setSubmitted(false)
  }, [])

  const resetForm = useCallback(
    (data?: EmployeeFormData) => {
      setFormData(data ?? emptyEmployeeForm())
      setErrors({})
      setSubmitted(false)
    },
    [],
  )

  return {
    formData,
    setFormData,
    errors,
    setErrors: setFormErrors,
    updateField,
    updateFields,
    validateForm,
    clearErrors,
    resetForm,
    submitted,
  }
}
