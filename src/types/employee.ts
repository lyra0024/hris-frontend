export type Gender = 'male' | 'female' | 'other'
export type EmployeeStatus = 'active' | 'inactive' | 'probation' | 'resigned'

export interface Department {
  id: number
  name: string
}

export interface Designation {
  id: number
  name: string
  department_id: number
}

export interface EmploymentType {
  id: number
  name: string
}

export interface Employee {
  id: number
  employee_number: string
  first_name: string
  last_name: string
  email: string
  phone_number: string
  gender: Gender
  date_of_birth: string
  department_id: number
  designation_id: number
  employment_type_id: number
  joining_date: string
  status: EmployeeStatus
  profile_photo: string | null
  address: string | null
  emergency_contact_name: string | null
  emergency_contact_number: string | null
  created_at?: string
  updated_at?: string
  department?: Department
  designation?: Designation
  employment_type?: EmploymentType
}

export interface EmployeeFormData {
  first_name: string
  last_name: string
  email: string
  phone_number: string
  gender: Gender | ''
  date_of_birth: string
  department_id: string
  designation_id: string
  employment_type_id: string
  joining_date: string
  status: EmployeeStatus | ''
  profile_photo: string
  address: string
  emergency_contact_name: string
  emergency_contact_number: string
}

export interface EmployeeFilters {
  search?: string
  department_id?: string
  designation_id?: string
  employment_type_id?: string
  status?: string
  page?: number
}

export interface PaginatedEmployees {
  current_page: number
  data: Employee[]
  last_page: number
  per_page: number
  total: number
  from: number | null
  to: number | null
}

export interface ApiResponse<T> {
  success: boolean
  message?: string
  data: T
}

export interface ValidationErrors {
  [key: string]: string[]
}
