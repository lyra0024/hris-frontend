import { Card } from 'flowbite-react'
import { HiUserGroup } from 'react-icons/hi'
import { Link } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader'

export default function DashboardPage() {
  return (
    <div className="hris-page">
      <PageHeader
        title="Dashboard"
        description="Welcome to HRIS"
      />
      <div className="page-grid grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="dashboard-card hover:shadow-md transition-shadow">
          <div className="dashboard-card-inner">
            <div className="dashboard-card-icon">
              <HiUserGroup className="h-8 w-8 text-blue-600" />
            </div>
            <div className="dashboard-card-content min-w-0">
              <h3 className="text-lg font-semibold text-gray-900">
                Employee Management
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Register, view, and manage employees
              </p>
              <Link
                to="/employees"
                className="mt-2 inline-block text-sm font-medium text-blue-600 hover:underline"
              >
                Go to Employee List →
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
