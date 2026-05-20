import {
  Pagination,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from 'flowbite-react'
import { HiEye, HiPencil, HiTrash } from 'react-icons/hi'
import { Link } from 'react-router-dom'
import AppButton from '../common/AppButton'
import type { Employee, PaginatedEmployees } from '../../types/employee'
import {
  departmentLabel,
  designationLabel,
} from '../../utils/masterData'
import { resolveProfilePhotoSrc } from '../../utils/profilePhoto'
import { formatDate, getFullName } from '../../utils/formatters'
import '../../styles/employees.css'

interface EmployeeTableProps {
  employees: Employee[]
  pagination: PaginatedEmployees | null
  loading: boolean
  onPageChange: (page: number) => void
  onDelete: (employee: Employee) => void
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`status-badge status-${status}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

function Avatar({ employee }: { employee: Employee }) {
  const photoSrc = resolveProfilePhotoSrc(employee.profile_photo)
  if (photoSrc) {
    return (
      <img src={photoSrc} alt="" className="employee-avatar" />
    )
  }
  const initials =
    `${employee.first_name[0]}${employee.last_name[0]}`.toUpperCase()
  return <div className="employee-avatar-placeholder">{initials}</div>
}

export default function EmployeeTable({
  employees,
  pagination,
  loading,
  onPageChange,
  onDelete,
}: EmployeeTableProps) {
  if (loading) {
    return (
      <div className="empty-state">
        <p>Loading employees...</p>
      </div>
    )
  }

  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <p>No employees found.</p>
        <p>Try adjusting your search filters or register a new employee.</p>
      </div>
    )
  }

  return (
    <>
      <div className="table-scroll">
        <Table hoverable className="employee-table">
          <TableHead>
            <TableRow>
              <TableHeadCell>Employee</TableHeadCell>
              <TableHeadCell>Employee ID</TableHeadCell>
              <TableHeadCell>Department</TableHeadCell>
              <TableHeadCell>Designation</TableHeadCell>
              <TableHeadCell>Status</TableHeadCell>
              <TableHeadCell>Joined</TableHeadCell>
              <TableHeadCell>
                <span className="sr-only">Actions</span>
              </TableHeadCell>
            </TableRow>
          </TableHead>
          <TableBody className="divide-y divide-gray-200">
            {employees.map((employee) => (
              <TableRow key={employee.id}>
                <TableCell>
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar employee={employee} />
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900 truncate">
                        {getFullName(employee.first_name, employee.last_name)}
                      </p>
                      <p className="text-sm text-gray-500 truncate">
                        {employee.email}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-sm whitespace-nowrap">
                  {employee.employee_number}
                </TableCell>
                <TableCell className="max-w-[140px] truncate">
                  {departmentLabel(employee.department)}
                </TableCell>
                <TableCell className="max-w-[140px] truncate">
                  {designationLabel(employee.designation)}
                </TableCell>
                <TableCell>
                  <StatusBadge status={employee.status} />
                </TableCell>
                <TableCell className="whitespace-nowrap">
                  {formatDate(employee.joining_date)}
                </TableCell>
                <TableCell>
                  <div className="action-buttons">
                    <AppButton
                      as={Link}
                      to={`/employees/${employee.id}`}
                      variant="icon"
                      title="View employee"
                      aria-label="View employee"
                    >
                      <HiEye className="h-5 w-5" />
                    </AppButton>
                    <AppButton
                      as={Link}
                      to={`/employees/${employee.id}/edit`}
                      variant="icon"
                      title="Edit employee"
                      aria-label="Edit employee"
                    >
                      <HiPencil className="h-5 w-5" />
                    </AppButton>
                    <AppButton
                      variant="icon-danger"
                      title="Delete employee"
                      aria-label="Delete employee"
                      onClick={() => onDelete(employee)}
                    >
                      <HiTrash className="h-5 w-5" />
                    </AppButton>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {pagination && pagination.last_page > 1 && (
        <div className="table-pagination">
          <p className="text-sm text-gray-500">
            Showing {pagination.from ?? 0}–{pagination.to ?? 0} of{' '}
            {pagination.total} employees
          </p>
          <Pagination
            currentPage={pagination.current_page}
            totalPages={pagination.last_page}
            onPageChange={onPageChange}
            showIcons
          />
        </div>
      )}
    </>
  )
}
