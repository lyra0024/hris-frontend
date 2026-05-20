import api from './axios'
import type { ApiResponse } from '../types/employee'
import type {
  DepartmentApi,
  DesignationApi,
  EmploymentTypeApi,
} from '../utils/masterData'

export const masterDataApi = {
  getDepartments: () =>
    api.get<ApiResponse<DepartmentApi[]>>('/departments'),

  getDesignations: () =>
    api.get<ApiResponse<DesignationApi[]>>('/designations'),

  getEmploymentTypes: () =>
    api.get<ApiResponse<EmploymentTypeApi[]>>('/employment-types'),
}
