import { HiMenu } from 'react-icons/hi'
import AppButton from '../common/AppButton'

interface HeaderProps {
  onMenuToggle: () => void
}

export default function Header({ onMenuToggle }: HeaderProps) {
  return (
    <header className="hris-header">
      <div className="hris-mobile-toggle">
        <AppButton
          variant="icon"
          onClick={onMenuToggle}
          aria-label="Open menu"
        >
          <HiMenu className="h-5 w-5" />
        </AppButton>
      </div>
    </header>
  )
}
