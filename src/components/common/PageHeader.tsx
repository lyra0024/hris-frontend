import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  description?: string
  actions?: ReactNode
}

export default function PageHeader({
  title,
  description,
  actions,
}: PageHeaderProps) {
  return (
    <div className="page-header">
      <div className="page-header-title-row">
        <h1>{title}</h1>
        {actions && (
          <div className="page-header-actions flex flex-wrap gap-2 shrink-0">
            {actions}
          </div>
        )}
      </div>
      {description && <p>{description}</p>}
    </div>
  )
}
