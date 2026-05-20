import { Alert } from 'flowbite-react'
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import FeedbackModal from '../common/FeedbackModal'
import Header from './Header'
import Sidebar from './Sidebar'
import Footer from './Footer'
import { useApp } from '../../hooks/useApp'
import '../../styles/layout.css'

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const {
    feedback,
    dismissFeedback,
    masterDataError,
    clearMasterDataError,
  } = useApp()

  return (
    <div className="hris-layout">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="hris-main">
        <main className="hris-content">
          <Header onMenuToggle={() => setSidebarOpen((prev) => !prev)} />
          {masterDataError && (
            <Alert
              color="failure"
              className="mb-4"
              onDismiss={clearMasterDataError}
            >
              <span className="font-medium">Could not load form options.</span>{' '}
              {masterDataError}
            </Alert>
          )}
          <Outlet />
        </main>
        <Footer />
      </div>

      <FeedbackModal
        show={feedback.show}
        type={feedback.type}
        title={feedback.title}
        message={feedback.message}
        onClose={dismissFeedback}
      />
    </div>
  )
}
