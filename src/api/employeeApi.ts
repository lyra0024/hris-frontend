import api from './axios'
import type {
  ApiResponse,
  Employee,
  EmployeeFilters,
  PaginatedEmployees,
} from '../types/employee'

export const employeeApi = {
  getAll: (filters: EmployeeFilters = {}) =>
    api.get<ApiResponse<PaginatedEmployees>>('/employees', { params: filters }),

  getById: (id: number | string) =>
    api.get<ApiResponse<Employee>>(`/employees/${id}`),

  create: (data: Record<string, unknown>) =>
    api.post<ApiResponse<Employee>>('/employees', data),

  update: (id: number | string, data: Record<string, unknown>) =>
    api.put<ApiResponse<Employee>>(`/employees/${id}`, data),

  delete: (id: number | string) =>
    api.delete<ApiResponse<null>>(`/employees/${id}`),
}
