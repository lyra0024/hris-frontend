import { useEffect, useState } from 'react'
import AppButton from '../components/common/AppButton'
import { HiArrowLeft, HiPencil, HiTrash } from 'react-icons/hi'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { employeeApi } from '../api/employeeApi'
import ConfirmModal from '../components/common/ConfirmModal'
import LoadingSpinner from '../components/common/LoadingSpinner'
import PageHeader from '../components/common/PageHeader'
import { useApp } from '../hooks/useApp'
import type { Employee } from '../types/employee'
import {
  departmentLabel,
  designationLabel,
  employmentTypeLabel,
} from '../utils/masterData'
import {
  formatDate,
  formatStatus,
  getFullName,
} from '../utils/formatters'
import { resolveProfilePhotoSrc } from '../utils/profilePhoto'
import '../styles/employees.css'

export default function EmployeeDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { showFeedback } = useApp()
  const [employee, setEmployee] = useState<Employee | null>(null)
  const [loading, setLoading] = useState(true)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!id) return
    const load = async () => {
      setLoading(true)
      try {
        const { data } = await employeeApi.getById(id)
        setEmployee(data.data)
      } catch {
        showFeedback({
          type: 'error',
          title: 'Not Found',
          message: 'Employee not found.',
          onClose: () => navigate('/employees'),
        })
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id, navigate, showFeedback])

  const handleDelete = async () => {
    if (!id) return
    setDeleting(true)
    try {
      await employeeApi.delete(id)
      setShowDeleteModal(false)
      showFeedback({
        type: 'success',
        title: 'Employee Deleted',
        message: 'The employee has been removed from the system.',
        onClose: () => navigate('/employees'),
      })
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: string }).message)
          : 'Failed to delete employee'
      showFeedback({
        type: 'error',
        title: 'Delete Failed',
        message,
      })
    } finally {
      setDeleting(false)
    }
  }

  if (loading) return <LoadingSpinner message="Loading employee details..." />
  if (!employee) return null

  const detailFields = [
    { label: 'Employee ID', value: employee.employee_number },
    { label: 'Email', value: employee.email },
    { label: 'Phone', value: employee.phone_number },
    { label: 'Gender', value: formatStatus(employee.gender) },
    { label: 'Date of Birth', value: formatDate(employee.date_of_birth) },
    { label: 'Department', value: departmentLabel(employee.department) },
    { label: 'Designation', value: designationLabel(employee.designation) },
    {
      label: 'Employment Type',
      value: employmentTypeLabel(employee.employment_type),
    },
    { label: 'Joining Date', value: formatDate(employee.joining_date) },
    { label: 'Status', value: formatStatus(employee.status) },
    { label: 'Address', value: employee.address || '—' },
    {
      label: 'Emergency Contact',
      value: employee.emergency_contact_name
        ? `${employee.emergency_contact_name} (${employee.emergency_contact_number})`
        : '—',
    },
  ]

  const photoSrc = resolveProfilePhotoSrc(employee.profile_photo)

  return (
    <div className="hris-page">
      <PageHeader
        title={getFullName(employee.first_name, employee.last_name)}
        description="Employee profile and details"
        actions={
          <>
            <AppButton as={Link} to="/employees" variant="secondary" size="sm">
              <HiArrowLeft className="mr-1.5 h-4 w-4" />
              Back
            </AppButton>
            <AppButton
              as={Link}
              to={`/employees/${id}/edit`}
              variant="primary"
              size="sm"
            >
              <HiPencil className="mr-1.5 h-4 w-4" />
              Edit
            </AppButton>
            <AppButton
              variant="danger"
              size="sm"
              onClick={() => setShowDeleteModal(true)}
            >
              <HiTrash className="mr-1.5 h-4 w-4" />
              Delete
            </AppButton>
          </>
        }
      />

      <div className="form-section">
        <div className="detail-profile">
          {photoSrc ? (
            <img
              src={photoSrc}
              alt=""
              className="detail-profile-photo"
            />
          ) : (
            <div className="form-photo-placeholder">
              {employee.first_name[0]}
              {employee.last_name[0]}
            </div>
          )}
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {getFullName(employee.first_name, employee.last_name)}
            </h2>
            <p className="text-gray-500">{employee.email}</p>
            <span className={`status-badge status-${employee.status} mt-2`}>
              {formatStatus(employee.status)}
            </span>
          </div>
        </div>

        <div className="detail-grid">
          {detailFields.map((field) => (
            <div key={field.label} className="detail-item">
              <label>{field.label}</label>
              <p>{field.value}</p>
            </div>
          ))}
        </div>
      </div>

      <ConfirmModal
        show={showDeleteModal}
        title="Delete Employee"
        message={`Are you sure you want to delete ${employee.first_name} ${employee.last_name}? This action can be undone from the database.`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
        loading={deleting}
      />
    </div>
  )
}
