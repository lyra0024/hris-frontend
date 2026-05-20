import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { masterDataApi } from '../api/masterDataApi'
import type { Department, Designation, EmploymentType } from '../types/employee'
import {
  mapDepartment,
  mapDesignation,
  mapEmploymentType,
} from '../utils/masterData'
import {
  AppContext,
  defaultFeedbackTitles,
  emptyFeedback,
  type FeedbackOptions,
  type FeedbackState,
} from './appContext'

async function fetchMasterData() {
  const [deptRes, desigRes, empTypeRes] = await Promise.all([
    masterDataApi.getDepartments(),
    masterDataApi.getDesignations(),
    masterDataApi.getEmploymentTypes(),
  ])

  if (!deptRes.data.success || !desigRes.data.success || !empTypeRes.data.success) {
    throw new Error('Master data API returned an error')
  }

  return {
    departments: deptRes.data.data.map(mapDepartment),
    designations: desigRes.data.data.map(mapDesignation),
    employmentTypes: empTypeRes.data.data.map(mapEmploymentType),
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [departments, setDepartments] = useState<Department[]>([])
  const [designations, setDesignations] = useState<Designation[]>([])
  const [employmentTypes, setEmploymentTypes] = useState<EmploymentType[]>([])
  const [masterDataLoading, setMasterDataLoading] = useState(true)
  const [masterDataError, setMasterDataError] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<FeedbackState>(emptyFeedback)

  const showFeedback = useCallback((options: FeedbackOptions) => {
    setFeedback({
      show: true,
      type: options.type,
      title: options.title ?? defaultFeedbackTitles[options.type],
      message: options.message,
      onClose: options.onClose,
    })
  }, [])

  const dismissFeedback = useCallback(() => {
    setFeedback((current) => {
      current.onClose?.()
      return emptyFeedback
    })
  }, [])

  const refreshMasterData = useCallback(async () => {
    setMasterDataLoading(true)
    setMasterDataError(null)
    try {
      const data = await fetchMasterData()
      setDepartments(data.departments)
      setDesignations(data.designations)
      setEmploymentTypes(data.employmentTypes)
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: string }).message)
          : 'Failed to load departments, designations, or employment types'
      setMasterDataError(message)
      setDepartments([])
      setDesignations([])
      setEmploymentTypes([])
    } finally {
      setMasterDataLoading(false)
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    ;(async () => {
      try {
        const data = await fetchMasterData()
        if (cancelled) return
        setDepartments(data.departments)
        setDesignations(data.designations)
        setEmploymentTypes(data.employmentTypes)
        setMasterDataError(null)
      } catch (err: unknown) {
        if (cancelled) return
        const message =
          err && typeof err === 'object' && 'message' in err
            ? String((err as { message: string }).message)
            : 'Failed to load departments, designations, or employment types'
        setMasterDataError(message)
        setDepartments([])
        setDesignations([])
        setEmploymentTypes([])
      } finally {
        if (!cancelled) {
          setMasterDataLoading(false)
        }
      }
    })()

    return () => {
      cancelled = true
    }
  }, [])

  const clearMasterDataError = useCallback(() => {
    setMasterDataError(null)
  }, [])

  const value = useMemo(
    () => ({
      departments,
      designations,
      employmentTypes,
      masterDataLoading,
      masterDataError,
      feedback,
      showFeedback,
      dismissFeedback,
      refreshMasterData,
      clearMasterDataError,
    }),
    [
      departments,
      designations,
      employmentTypes,
      masterDataLoading,
      masterDataError,
      feedback,
      showFeedback,
      dismissFeedback,
      refreshMasterData,
      clearMasterDataError,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
