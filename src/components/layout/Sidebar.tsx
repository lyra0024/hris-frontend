import {
  Sidebar as FlowbiteSidebar,
  SidebarItem,
  SidebarItemGroup,
  SidebarItems,
} from 'flowbite-react'
import { HiHome, HiUserGroup } from 'react-icons/hi'
import { useLocation, useNavigate } from 'react-router-dom'
import '../../styles/layout.css'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const navItems = [
  { path: '/', label: 'Dashboard', icon: HiHome, exact: true },
  { path: '/employees', label: 'Employee List', icon: HiUserGroup, exact: false },
]

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const navigate = useNavigate()
  const location = useLocation()

  const isActive = (path: string, exact: boolean) =>
    exact ? location.pathname === path : location.pathname.startsWith(path)

  return (
    <>
      <div
        className={`hris-sidebar-overlay ${isOpen ? 'visible' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`hris-sidebar ${isOpen ? 'open' : ''}`}>
        <FlowbiteSidebar aria-label="Main navigation" className="hris-sidebar-flowbite">
          <div className="hris-sidebar-brand">
            <h1>HRIS</h1>
            <span>Employee Management</span>
          </div>
          <SidebarItems className="hris-sidebar-nav">
            <SidebarItemGroup>
              {navItems.map((item) => {
                const Icon = item.icon
                const active = isActive(item.path, item.exact)
                return (
                  <SidebarItem
                    key={item.path}
                    as="button"
                    active={active}
                    onClick={() => {
                      navigate(item.path)
                      onClose()
                    }}
                  >
                    <span className="flex items-center gap-2">
                      <Icon
                        className={`h-5 w-5 shrink-0 ${active ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}
                        aria-hidden
                      />
                      {item.label}
                    </span>
                  </SidebarItem>
                )
              })}
            </SidebarItemGroup>
          </SidebarItems>
        </FlowbiteSidebar>
      </aside>
    </>
  )
}
