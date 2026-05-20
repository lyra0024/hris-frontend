import AppButton from '../common/AppButton'
import { useMemo, useState } from 'react'
import FormInput from '../common/FormInput'
import FormSelect from '../common/FormSelect'
import FormDatePicker from '../common/FormDatePicker'
import FormTextarea from '../common/FormTextarea'
import FormFileUpload from '../common/FormFileUpload'
import { useApp } from '../../hooks/useApp'
import type { EmployeeFormData } from '../../types/employee'
import type { FormErrors } from '../../utils/validation'
import {
  FORM_COPY,
  PROFILE_PHOTO_MAX_BYTES,
} from '../../constants/formCopy'
import { fileToBase64 } from '../../utils/formatters'
import { resolveProfilePhotoSrc } from '../../utils/profilePhoto'
import { filterDesignationsByDepartment } from '../../utils/masterData'
import {
  DOB_MAX_DATE,
  DOB_MIN_DATE,
  JOINING_MIN_DATE,
} from '../../utils/validation'
import '../../styles/forms.css'

interface EmployeeFormProps {
  formData: EmployeeFormData
  errors: FormErrors
  onChange: <K extends keyof EmployeeFormData>(
    field: K,
    value: EmployeeFormData[K],
  ) => void
  onFieldsChange?: (patch: Partial<EmployeeFormData>) => void
  onSubmit: () => void
  onCancel: () => void
  submitLabel: string
  employeeNumber?: string
  loading?: boolean
}

const genderOptions = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
]

const statusOptions = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'probation', label: 'Probation' },
  { value: 'resigned', label: 'Resigned' },
]

const today = new Date().toISOString().split('T')[0]

export default function EmployeeForm({
  formData,
  errors,
  onChange,
  onFieldsChange,
  onSubmit,
  onCancel,
  submitLabel,
  employeeNumber,
  loading = false,
}: EmployeeFormProps) {
  const { departments, designations, employmentTypes, masterDataLoading } =
    useApp()
  const [photoLoading, setPhotoLoading] = useState(false)
  const [photoError, setPhotoError] = useState<string | undefined>()

  const designationOptions = useMemo(
    () =>
      filterDesignationsByDepartment(designations, formData.department_id).map(
        (d) => ({
          value: String(d.id),
          label: d.name,
        }),
      ),
    [designations, formData.department_id],
  )

  const handleDepartmentChange = (departmentId: string) => {
    const current = designations.find(
      (d) => String(d.id) === formData.designation_id,
    )
    const resetDesignation =
      !current || String(current.department_id) !== departmentId

    if (onFieldsChange) {
      onFieldsChange({
        department_id: departmentId,
        ...(resetDesignation ? { designation_id: '' } : {}),
      })
      return
    }

    onChange('department_id', departmentId)
    if (resetDesignation) {
      onChange('designation_id', '')
    }
  }

  const handlePhotoChange = async (file: File | null) => {
    if (!file) {
      onChange('profile_photo', '')
      setPhotoError(undefined)
      return
    }
    if (file.size > PROFILE_PHOTO_MAX_BYTES) {
      setPhotoError(FORM_COPY.photoErrors.maxSize)
      return
    }
    if (!file.type.startsWith('image/')) {
      setPhotoError(FORM_COPY.photoErrors.invalidType)
      return
    }
    setPhotoLoading(true)
    setPhotoError(undefined)
    try {
      const base64 = await fileToBase64(file)
      onChange('profile_photo', base64)
    } catch {
      setPhotoError(FORM_COPY.photoErrors.readFailed)
    } finally {
      setPhotoLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <section className="form-section">
        <h3 className="form-section-title">Personal Information</h3>
        <div className="form-grid">
          {employeeNumber && (
            <FormInput
              id="employee_number"
              label="Employee ID"
              value={employeeNumber}
              onChange={() => {}}
              readOnly
              disabled
            />
          )}
          <FormInput
            id="first_name"
            label="First Name"
            value={formData.first_name}
            onChange={(v) => onChange('first_name', v)}
            placeholder="e.g. John"
            required
            error={errors.first_name}
          />
          <FormInput
            id="last_name"
            label="Last Name"
            value={formData.last_name}
            onChange={(v) => onChange('last_name', v)}
            placeholder="e.g. Doe"
            required
            error={errors.last_name}
          />
          <FormInput
            id="email"
            label="Email"
            type="email"
            value={formData.email}
            onChange={(v) => onChange('email', v)}
            placeholder="name@company.com"
            required
            error={errors.email}
          />
          <FormInput
            id="phone_number"
            label="Phone Number"
            type="tel"
            value={formData.phone_number}
            onChange={(v) => onChange('phone_number', v)}
            placeholder="e.g. +1 555 123 4567"
            required
            error={errors.phone_number}
          />
          <FormSelect
            id="gender"
            label="Gender"
            value={formData.gender}
            onChange={(v) => onChange('gender', v as EmployeeFormData['gender'])}
            options={genderOptions}
            required
            error={errors.gender}
          />
          <FormDatePicker
            id="date_of_birth"
            label="Date of Birth"
            value={formData.date_of_birth}
            onChange={(v) => onChange('date_of_birth', v)}
            required
            min={DOB_MIN_DATE()}
            max={DOB_MAX_DATE()}
            error={errors.date_of_birth}
          />
          <div className="form-grid-full">
            <FormFileUpload
              id="profile_photo"
              label={FORM_COPY.profilePhoto.label}
              previewUrl={resolveProfilePhotoSrc(formData.profile_photo)}
              onChange={handlePhotoChange}
              error={photoError ?? errors.profile_photo}
              helperText={
                photoLoading ? FORM_COPY.profilePhoto.processing : undefined
              }
              loading={photoLoading}
            />
          </div>
        </div>
      </section>

      <section className="form-section">
        <h3 className="form-section-title">Employment Details</h3>
        <div className="form-grid">
          <FormSelect
            id="department_id"
            label="Department"
            value={formData.department_id}
            onChange={handleDepartmentChange}
            options={departments.map((d) => ({
              value: String(d.id),
              label: d.name,
            }))}
            required
            disabled={masterDataLoading}
            error={errors.department_id}
          />
          <FormSelect
            id="designation_id"
            label="Designation"
            value={formData.designation_id}
            onChange={(v) => onChange('designation_id', v)}
            options={designationOptions}
            placeholder={
              formData.department_id
                ? FORM_COPY.employment.designationPlaceholder
                : FORM_COPY.employment.designationPlaceholderNoDepartment
            }
            required
            disabled={masterDataLoading || !formData.department_id}
            error={errors.designation_id}
          />
          <FormSelect
            id="employment_type_id"
            label="Employment Type"
            value={formData.employment_type_id}
            onChange={(v) => onChange('employment_type_id', v)}
            options={employmentTypes.map((t) => ({
              value: String(t.id),
              label: t.name,
            }))}
            required
            disabled={masterDataLoading}
            error={errors.employment_type_id}
          />
          <FormDatePicker
            id="joining_date"
            label="Joining Date"
            value={formData.joining_date}
            onChange={(v) => onChange('joining_date', v)}
            required
            min={
              formData.date_of_birth &&
              formData.date_of_birth > JOINING_MIN_DATE
                ? formData.date_of_birth
                : JOINING_MIN_DATE
            }
            max={today}
            error={errors.joining_date}
          />
          <FormSelect
            id="status"
            label="Status"
            value={formData.status}
            onChange={(v) => onChange('status', v as EmployeeFormData['status'])}
            options={statusOptions}
            required
            error={errors.status}
          />
        </div>
      </section>

      <section className="form-section">
        <h3 className="form-section-title">Additional Information</h3>
        <div className="form-grid">
          <div className="form-grid-full">
            <FormTextarea
              id="address"
              label="Address"
              value={formData.address}
              onChange={(v) => onChange('address', v)}
              placeholder="Street, city, state, postal code"
              required
              error={errors.address}
            />
          </div>
          <FormInput
            id="emergency_contact_name"
            label="Emergency Contact Name"
            value={formData.emergency_contact_name}
            onChange={(v) => onChange('emergency_contact_name', v)}
            required
            error={errors.emergency_contact_name}
          />
          <FormInput
            id="emergency_contact_number"
            label="Emergency Contact Number"
            type="tel"
            value={formData.emergency_contact_number}
            onChange={(v) => onChange('emergency_contact_number', v)}
            required
            error={errors.emergency_contact_number}
          />
        </div>
      </section>

      <div className="form-actions">
        <AppButton
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </AppButton>
        <AppButton type="submit" variant="primary" disabled={loading}>
          {loading ? 'Saving...' : submitLabel}
        </AppButton>
      </div>
    </form>
  )
}
