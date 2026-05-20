import { Modal, ModalBody, ModalFooter, ModalHeader } from 'flowbite-react'
import {
  HiCheckCircle,
  HiExclamationCircle,
  HiInformationCircle,
} from 'react-icons/hi'
import { hrisModalTheme } from '../../theme/hrisModalTheme'
import AppButton from './AppButton'

export type FeedbackType = 'success' | 'error' | 'info'

interface FeedbackModalProps {
  show: boolean
  type: FeedbackType
  title: string
  message: string
  onClose: () => void
}

const config: Record<
  FeedbackType,
  { icon: typeof HiCheckCircle; iconClass: string; titleDefault: string }
> = {
  success: {
    icon: HiCheckCircle,
    iconClass: 'text-green-600',
    titleDefault: 'Success',
  },
  error: {
    icon: HiExclamationCircle,
    iconClass: 'text-red-600',
    titleDefault: 'Something Went Wrong',
  },
  info: {
    icon: HiInformationCircle,
    iconClass: 'text-blue-600',
    titleDefault: 'Notice',
  },
}

export default function FeedbackModal({
  show,
  type,
  title,
  message,
  onClose,
}: FeedbackModalProps) {
  const { icon: Icon, iconClass } = config[type]

  return (
    <Modal
      show={show}
      onClose={onClose}
      size="md"
      position="center"
      dismissible
      theme={hrisModalTheme}
      className="hris-modal"
    >
      <ModalHeader>
        <div className="flex items-center gap-3">
          <Icon className={`h-7 w-7 shrink-0 ${iconClass}`} aria-hidden />
          <span>{title || config[type].titleDefault}</span>
        </div>
      </ModalHeader>
      <ModalBody>
        <p className="text-sm leading-relaxed text-gray-600">{message}</p>
      </ModalBody>
      <ModalFooter className="justify-end gap-2">
        <AppButton
          variant={type === 'error' ? 'secondary' : 'primary'}
          onClick={onClose}
        >
          Close
        </AppButton>
      </ModalFooter>
    </Modal>
  )
}
