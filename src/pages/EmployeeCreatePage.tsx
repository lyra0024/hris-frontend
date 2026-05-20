import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { employeeApi } from '../api/employeeApi'
import PageHeader from '../components/common/PageHeader'
import EmployeeForm from '../components/employees/EmployeeForm'
import { useApp } from '../hooks/useApp'
import { useEmployeeForm, formDataToPayload } from '../hooks/useEmployeeForm'
import { validationFeedback } from '../utils/feedbackMessages'
import { mapApiErrors } from '../utils/validation'

export default function EmployeeCreatePage() {
  const navigate = useNavigate()
  const { showFeedback, designations } = useApp()
  const {
    formData,
    errors,
    updateField,
    updateFields,
    validateForm,
    setErrors,
  } = useEmployeeForm(undefined, { designations })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!validateForm()) return

    setLoading(true)
    try {
      await employeeApi.create(formDataToPayload(formData))
      showFeedback({
        type: 'success',
        title: 'Employee Registered',
        message: 'The employee has been registered successfully.',
        onClose: () => navigate('/employees'),
      })
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'type' in err && err.type === 'validation') {
        const validationErr = err as unknown as {
          errors?: Record<string, string[]>
          message?: string
        }
        const apiErrors = validationErr.errors ?? {}
        setErrors(mapApiErrors(apiErrors))
        const { title, message } = validationFeedback(apiErrors, 'create')
        showFeedback({ type: 'error', title, message })
      } else {
        const message =
          err && typeof err === 'object' && 'message' in err
            ? String((err as { message: string }).message)
            : 'Failed to register employee'
        showFeedback({
          type: 'error',
          title: 'Registration Failed',
          message,
        })
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="hris-page">
      <PageHeader
        title="Register Employee"
        description="Add a new employee to the system"
      />
      <EmployeeForm
        formData={formData}
        errors={errors}
        onChange={updateField}
        onFieldsChange={updateFields}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/employees')}
        submitLabel="Register Employee"
        loading={loading}
      />
    </div>
  )
}
