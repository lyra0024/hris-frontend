import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { employeeApi } from '../api/employeeApi'
import LoadingSpinner from '../components/common/LoadingSpinner'
import PageHeader from '../components/common/PageHeader'
import EmployeeForm from '../components/employees/EmployeeForm'
import { useApp } from '../hooks/useApp'
import {
  useEmployeeForm,
  employeeToFormData,
  formDataToPayload,
} from '../hooks/useEmployeeForm'
import { validationFeedback } from '../utils/feedbackMessages'
import { mapApiErrors } from '../utils/validation'

export default function EmployeeEditPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { showFeedback, designations } = useApp()
  const {
    formData,
    errors,
    updateField,
    updateFields,
    validateForm,
    setErrors,
    resetForm,
  } = useEmployeeForm(undefined, { designations })
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [employeeNumber, setEmployeeNumber] = useState<string | undefined>()

  useEffect(() => {
    if (!id) return
    const load = async () => {
      setFetching(true)
      try {
        const { data } = await employeeApi.getById(id)
        resetForm(employeeToFormData(data.data))
        setEmployeeNumber(data.data.employee_number)
      } catch {
        showFeedback({
          type: 'error',
          title: 'Not Found',
          message: 'Employee not found.',
          onClose: () => navigate('/employees'),
        })
      } finally {
        setFetching(false)
      }
    }
    load()
  }, [id, navigate, resetForm, showFeedback])

  const handleSubmit = async () => {
    if (!id) return
    if (!validateForm()) return

    setLoading(true)
    try {
      await employeeApi.update(id, formDataToPayload(formData))
      showFeedback({
        type: 'success',
        title: 'Employee Updated',
        message: 'Employee details have been saved successfully.',
        onClose: () => navigate(`/employees/${id}`),
      })
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'type' in err && err.type === 'validation') {
        const validationErr = err as unknown as {
          errors?: Record<string, string[]>
          message?: string
        }
        const apiErrors = validationErr.errors ?? {}
        setErrors(mapApiErrors(apiErrors))
        const { title, message } = validationFeedback(apiErrors, 'edit')
        showFeedback({ type: 'error', title, message })
      } else {
        const message =
          err && typeof err === 'object' && 'message' in err
            ? String((err as { message: string }).message)
            : 'Failed to update employee'
        showFeedback({
          type: 'error',
          title: 'Update Failed',
          message,
        })
      }
    } finally {
      setLoading(false)
    }
  }

  if (fetching) return <LoadingSpinner message="Loading employee..." />

  return (
    <div className="hris-page">
      <PageHeader
        title="Edit Employee"
        description="Update employee information"
      />
      <EmployeeForm
        formData={formData}
        errors={errors}
        onChange={updateField}
        onFieldsChange={updateFields}
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/employees/${id}`)}
        submitLabel="Save Changes"
        employeeNumber={employeeNumber}
        loading={loading}
      />
    </div>
  )
}
