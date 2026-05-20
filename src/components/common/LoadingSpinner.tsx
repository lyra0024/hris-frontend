import { Spinner } from 'flowbite-react'

interface LoadingSpinnerProps {
  message?: string
}

export default function LoadingSpinner({
  message = 'Loading...',
}: LoadingSpinnerProps) {
  return (
    <div className="loading-overlay">
      <Spinner size="xl" />
      <span>{message}</span>
    </div>
  )
}
