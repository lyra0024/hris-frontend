import { useCallback, useEffect, useMemo, useState } from 'react'
import AppButton from '../components/common/AppButton'
import { HiPlus } from 'react-icons/hi'
import { Link } from 'react-router-dom'
import { employeeApi } from '../api/employeeApi'
import ConfirmModal from '../components/common/ConfirmModal'
import PageHeader from '../components/common/PageHeader'
import EmployeeFilters from '../components/employees/EmployeeFilters'
import EmployeeTable from '../components/employees/EmployeeTable'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { useApp } from '../hooks/useApp'
import type { Employee, EmployeeFilters as Filters, PaginatedEmployees } from '../types/employee'
import '../styles/employees.css'

const defaultFilters: Filters = { page: 1 }

const SEARCH_DEBOUNCE_MS = 300

export default function EmployeeListPage() {
  const { showFeedback } = useApp()
  const [filters, setFilters] = useState<Filters>(defaultFilters)
  const debouncedSearch = useDebouncedValue(filters.search ?? '', SEARCH_DEBOUNCE_MS)
  const [employees, setEmployees] = useState<Employee[]>([])
  const [pagination, setPagination] = useState<PaginatedEmployees | null>(null)
  const [loading, setLoading] = useState(true)
  const [deleteTarget, setDeleteTarget] = useState<Employee | null>(null)
  const [deleting, setDeleting] = useState(false)

  const queryFilters = useMemo(
    (): Filters => ({
      department_id: filters.department_id,
      designation_id: filters.designation_id,
      employment_type_id: filters.employment_type_id,
      status: filters.status,
      search: debouncedSearch || undefined,
      page: filters.page ?? 1,
    }),
    [
      debouncedSearch,
      filters.department_id,
      filters.designation_id,
      filters.employment_type_id,
      filters.status,
      filters.page,
    ],
  )

  const fetchEmployees = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await employeeApi.getAll(queryFilters)
      setEmployees(data.data.data)
      setPagination(data.data)
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: string }).message)
          : 'Failed to load employees'
      showFeedback({
        type: 'error',
        title: 'Load Failed',
        message,
      })
      setEmployees([])
      setPagination(null)
    } finally {
      setLoading(false)
    }
  }, [queryFilters, showFeedback])

  useEffect(() => {
    let cancelled = false

    queueMicrotask(() => {
      if (!cancelled) setLoading(true)
    })

    ;(async () => {
      try {
        const { data } = await employeeApi.getAll(queryFilters)
        if (cancelled) return
        setEmployees(data.data.data)
        setPagination(data.data)
      } catch (err: unknown) {
        if (cancelled) return
        const message =
          err && typeof err === 'object' && 'message' in err
            ? String((err as { message: string }).message)
            : 'Failed to load employees'
        showFeedback({
          type: 'error',
          title: 'Load Failed',
          message,
        })
        setEmployees([])
        setPagination(null)
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    })()

    return () => {
      cancelled = true
    }
  }, [queryFilters, showFeedback])

  const handleFiltersChange = (next: Filters) => {
    setFilters({ ...next, page: 1 })
  }

  const handleReset = () => {
    setFilters(defaultFilters)
  }

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }))
  }

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await employeeApi.delete(deleteTarget.id)
      setDeleteTarget(null)
      showFeedback({
        type: 'success',
        title: 'Employee Deleted',
        message: 'The employee has been removed from the system.',
        onClose: () => fetchEmployees(),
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

  return (
    <div className="hris-page">
      <PageHeader
        title="Employee List"
        description="Manage your organization's employee records"
        actions={
          <AppButton as={Link} to="/employees/new" variant="primary">
            <HiPlus className="mr-2 h-5 w-5" />
            Register Employee
          </AppButton>
        }
      />

      <EmployeeFilters
        filters={filters}
        onChange={handleFiltersChange}
        onReset={handleReset}
      />

      <div className="employee-table-card">
        {pagination && (
          <div className="employee-table-header">
            <span className="text-sm text-gray-500">
              {pagination.total} employees
            </span>
          </div>
        )}
        <EmployeeTable
          employees={employees}
          pagination={pagination}
          loading={loading}
          onPageChange={handlePageChange}
          onDelete={setDeleteTarget}
        />
      </div>

      <ConfirmModal
        show={!!deleteTarget}
        title="Delete Employee"
        message={`Are you sure you want to delete ${deleteTarget?.first_name} ${deleteTarget?.last_name}? This action can be undone from the database`}
        confirmLabel="Delete"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  )
}
