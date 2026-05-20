import type { Designation, EmployeeFormData } from '../types/employee'
import { VALIDATION_MESSAGES as MSG } from '../constants/validationMessages'

export type FormErrors = Partial<Record<keyof EmployeeFormData, string>>

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phoneRegex = /^\+?[\d\s\-()]{7,20}$/
const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/

const MIN_AGE = 18
const MAX_AGE = 100
const CENTURY_START_YEAR = 2000

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/

export interface ValidateOptions {
  designations?: Designation[]
}

/** Calendar date in local time; rejects malformed values (e.g. year 0330). */
export function parseIsoDate(value: string): Date | null {
  const trimmed = value.trim()
  const match = ISO_DATE.exec(trimmed)
  if (!match) return null

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  if (month < 1 || month > 12 || day < 1 || day > 31) return null

  const date = new Date(year, month - 1, day)
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null
  }

  return date
}

function startOfToday(): Date {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return today
}

function endOfToday(): Date {
  const today = new Date()
  today.setHours(23, 59, 59, 999)
  return today
}

/** YYYY-MM-DD for a date N years before today (local). */
export function dateYearsAgo(years: number): string {
  const d = new Date()
  d.setFullYear(d.getFullYear() - years)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export const DOB_MIN_DATE = () => dateYearsAgo(MAX_AGE)
export const DOB_MAX_DATE = () => dateYearsAgo(MIN_AGE)
export const JOINING_MIN_DATE = '2000-01-01'

function yearsBetween(from: Date, to: Date): number {
  let years = to.getFullYear() - from.getFullYear()
  const monthDiff = to.getMonth() - from.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && to.getDate() < from.getDate())) {
    years--
  }
  return years
}

function validateName(value: string, label: string): string | undefined {
  const trimmed = value.trim()
  if (!trimmed) return MSG.required(label)
  if (!nameRegex.test(trimmed)) return MSG.invalidName
  return undefined
}

function validatePhone(value: string, label: string, required = true): string | undefined {
  const trimmed = value.trim()
  if (!trimmed) return required ? MSG.required(label) : undefined
  if (!phoneRegex.test(trimmed)) return MSG.invalidPhone
  return undefined
}

function validateEmail(value: string): string | undefined {
  const trimmed = value.trim()
  if (!trimmed) return MSG.required('Email')
  if (!emailRegex.test(trimmed)) return MSG.invalidEmail
  if (trimmed.length > 255) return MSG.maxLength('Email', 255)
  return undefined
}

function validateDateOfBirth(value: string): string | undefined {
  if (!value) return MSG.required('Date of birth')
  const dob = parseIsoDate(value)
  if (!dob) return MSG.dobInvalid

  const today = startOfToday()
  if (dob > today) return MSG.dobFuture
  if (yearsBetween(dob, today) < MIN_AGE) return MSG.dobMinAge
  if (yearsBetween(dob, today) > MAX_AGE) return MSG.dobMaxAge
  return undefined
}

function validateJoiningDate(
  value: string,
  dateOfBirth: string,
): string | undefined {
  if (!value) return MSG.joiningRequired
  const joining = parseIsoDate(value)
  if (!joining) return MSG.joiningInvalid

  if (joining.getFullYear() < CENTURY_START_YEAR) return MSG.joiningCentury

  const today = endOfToday()
  if (joining > today) return MSG.joiningFuture

  const dob = parseIsoDate(dateOfBirth)
  if (dob && joining < dob) return MSG.joiningBeforeDob
  return undefined
}

function validateDesignation(
  designationId: string,
  departmentId: string,
  designations: Designation[],
): string | undefined {
  if (!designationId) return MSG.invalidDesignation
  if (!departmentId) return MSG.invalidDepartment
  const match = designations.find((d) => String(d.id) === designationId)
  if (!match) return MSG.invalidDesignation
  if (String(match.department_id) !== departmentId) {
    return MSG.designationDepartment
  }
  return undefined
}

export function validateField(
  field: keyof EmployeeFormData,
  data: EmployeeFormData,
  options: ValidateOptions = {},
): string | undefined {
  const { designations = [] } = options

  switch (field) {
    case 'first_name':
      return validateName(data.first_name, 'First name')
    case 'last_name':
      return validateName(data.last_name, 'Last name')
    case 'email':
      return validateEmail(data.email)
    case 'phone_number':
      return validatePhone(data.phone_number, 'Phone number')
    case 'gender':
      return data.gender ? undefined : MSG.invalidGender
    case 'date_of_birth':
      return validateDateOfBirth(data.date_of_birth)
    case 'department_id':
      return data.department_id ? undefined : MSG.invalidDepartment
    case 'designation_id':
      return validateDesignation(
        data.designation_id,
        data.department_id,
        designations,
      )
    case 'employment_type_id':
      return data.employment_type_id ? undefined : MSG.invalidEmploymentType
    case 'joining_date':
      return validateJoiningDate(data.joining_date, data.date_of_birth)
    case 'status':
      return data.status ? undefined : MSG.invalidStatus
    case 'address': {
      const trimmed = data.address.trim()
      if (!trimmed) return MSG.required('Address')
      if (trimmed.length < 5) return MSG.addressMin
      return undefined
    }
    case 'emergency_contact_name':
      return validateName(
        data.emergency_contact_name,
        'Emergency contact name',
      )
    case 'emergency_contact_number':
      return validatePhone(
        data.emergency_contact_number,
        'Emergency contact number',
        true,
      )
    case 'profile_photo':
      return undefined
    default:
      return undefined
  }
}

export function validateEmployeeForm(
  data: EmployeeFormData,
  options: ValidateOptions = {},
): FormErrors {
  const fields: (keyof EmployeeFormData)[] = [
    'first_name',
    'last_name',
    'email',
    'phone_number',
    'gender',
    'date_of_birth',
    'department_id',
    'designation_id',
    'employment_type_id',
    'joining_date',
    'status',
    'address',
    'emergency_contact_name',
    'emergency_contact_number',
  ]

  const errors: FormErrors = {}
  for (const field of fields) {
    const message = validateField(field, data, options)
    if (message) errors[field] = message
  }
  return errors
}

export function mapApiErrors(
  apiErrors: Record<string, string[]>,
): FormErrors {
  const errors: FormErrors = {}
  for (const [key, messages] of Object.entries(apiErrors)) {
    if (!messages[0]) continue
    if (key === 'email' && /already been taken/i.test(messages[0])) {
      errors.email = MSG.emailTaken
      continue
    }
    errors[key as keyof EmployeeFormData] = messages[0]
  }
  return errors
}

export function scrollToFirstError(errors: FormErrors): void {
  const firstField = Object.keys(errors)[0] as keyof EmployeeFormData | undefined
  if (!firstField) return
  const el = document.getElementById(String(firstField))
  el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  if (el instanceof HTMLElement) {
    el.focus({ preventScroll: true })
  }
}
