import { createContext } from 'react'
import type { FeedbackType } from '../components/common/FeedbackModal'
import type {
  Department,
  Designation,
  EmploymentType,
} from '../types/employee'

export interface FeedbackOptions {
  type: FeedbackType
  title?: string
  message: string
  onClose?: () => void
}

export interface FeedbackState {
  show: boolean
  type: FeedbackType
  title: string
  message: string
  onClose?: () => void
}

export interface AppContextValue {
  departments: Department[]
  designations: Designation[]
  employmentTypes: EmploymentType[]
  masterDataLoading: boolean
  masterDataError: string | null
  feedback: FeedbackState
  showFeedback: (options: FeedbackOptions) => void
  dismissFeedback: () => void
  refreshMasterData: () => Promise<void>
  clearMasterDataError: () => void
}

export const emptyFeedback: FeedbackState = {
  show: false,
  type: 'info',
  title: '',
  message: '',
}

export const defaultFeedbackTitles: Record<FeedbackType, string> = {
  success: 'Success',
  error: 'Error',
  info: 'Notice',
}

export const AppContext = createContext<AppContextValue | null>(null)
