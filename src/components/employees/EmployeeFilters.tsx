import { Label } from 'flowbite-react'
import AppButton from '../common/AppButton'
import FormSelect from '../common/FormSelect'
import SearchInput from '../common/SearchInput'
import { LIST_COPY } from '../../constants/listCopy'
import { useApp } from '../../hooks/useApp'
import type { EmployeeFilters as Filters } from '../../types/employee'
import { filterDesignationsByDepartment } from '../../utils/masterData'
import { useMemo } from 'react'
import '../../styles/employees.css'

interface EmployeeFiltersProps {
  filters: Filters
  onChange: (filters: Filters) => void
  onReset: () => void
}

const statusOptions = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'probation', label: 'Probation' },
  { value: 'resigned', label: 'Resigned' },
]

export default function EmployeeFilters({
  filters,
  onChange,
  onReset,
}: EmployeeFiltersProps) {
  const { departments, designations, employmentTypes } = useApp()

  const designationFilterOptions = useMemo(
    () =>
      filterDesignationsByDepartment(
        designations,
        filters.department_id,
      ).map((d) => ({
        value: String(d.id),
        label: d.name,
      })),
    [designations, filters.department_id],
  )

  const update = (key: keyof Filters, value: string) => {
    onChange({ ...filters, [key]: value || undefined })
  }

  const handleDepartmentFilterChange = (departmentId: string) => {
    const next: Filters = {
      ...filters,
      department_id: departmentId || undefined,
    }
    if (
      filters.designation_id &&
      !filterDesignationsByDepartment(designations, departmentId).some(
        (d) => String(d.id) === filters.designation_id,
      )
    ) {
      delete next.designation_id
    }
    onChange(next)
  }

  return (
    <div className="employee-filters">
      <div className="employee-filters-grid">
        <div className="hris-field min-w-0">
          <Label htmlFor="filter-search">{LIST_COPY.searchLabel}</Label>
          <SearchInput
            id="filter-search"
            value={filters.search ?? ''}
            onChange={(v) => update('search', v)}
          />
        </div>
        <FormSelect
          id="filter-department"
          label="Department"
          value={filters.department_id ?? ''}
          onChange={handleDepartmentFilterChange}
          options={departments.map((d) => ({
            value: String(d.id),
            label: d.name,
          }))}
          placeholder="All departments"
        />
        <FormSelect
          id="filter-designation"
          label="Designation"
          value={filters.designation_id ?? ''}
          onChange={(v) => update('designation_id', v)}
          options={
            filters.department_id
              ? designationFilterOptions
              : designations.map((d) => ({
                  value: String(d.id),
                  label: d.name,
                }))
          }
          placeholder="All designations"
        />
        <FormSelect
          id="filter-employment-type"
          label="Employment Type"
          value={filters.employment_type_id ?? ''}
          onChange={(v) => update('employment_type_id', v)}
          options={employmentTypes.map((t) => ({
            value: String(t.id),
            label: t.name,
          }))}
          placeholder="All types"
        />
        <FormSelect
          id="filter-status"
          label="Status"
          value={filters.status ?? ''}
          onChange={(v) => update('status', v)}
          options={statusOptions}
          placeholder="All status"
        />
        <div className="employee-filters-actions">
          <AppButton variant="secondary" onClick={onReset}>
            Reset
          </AppButton>
        </div>
      </div>
    </div>
  )
}
