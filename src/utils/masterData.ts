import type {
  Department,
  Designation,
  EmploymentType,
} from '../types/employee'

export interface DepartmentApi {
  id: number
  department: string
}

export interface DesignationApi {
  id: number
  designation: string
  department_id: number
}

export interface EmploymentTypeApi {
  id: number
  employment_type: string
}

export function mapDepartment(raw: DepartmentApi): Department {
  return { id: raw.id, name: raw.department }
}

export function mapDesignation(raw: DesignationApi): Designation {
  return {
    id: raw.id,
    name: raw.designation,
    department_id: raw.department_id,
  }
}

export function filterDesignationsByDepartment(
  designations: Designation[],
  departmentId: string | number | null | undefined,
): Designation[] {
  if (departmentId === '' || departmentId === null || departmentId === undefined) {
    return []
  }
  const id = Number(departmentId)
  return designations.filter((d) => d.department_id === id)
}

export function mapEmploymentType(raw: EmploymentTypeApi): EmploymentType {
  return { id: raw.id, name: raw.employment_type }
}

export function departmentLabel(
  item?: Department | DepartmentApi | null,
): string {
  if (!item) return '—'
  return 'name' in item && item.name
    ? item.name
    : 'department' in item
      ? item.department
      : '—'
}

export function designationLabel(
  item?: Designation | DesignationApi | null,
): string {
  if (!item) return '—'
  return 'name' in item && item.name
    ? item.name
    : 'designation' in item
      ? item.designation
      : '—'
}

export function employmentTypeLabel(
  item?: EmploymentType | EmploymentTypeApi | null,
): string {
  if (!item) return '—'
  return 'name' in item && item.name
    ? item.name
    : 'employment_type' in item
      ? item.employment_type
      : '—'
}
