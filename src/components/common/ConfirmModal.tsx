import { Modal, ModalBody, ModalFooter, ModalHeader } from 'flowbite-react'
import { hrisModalTheme } from '../../theme/hrisModalTheme'
import AppButton from './AppButton'

interface ConfirmModalProps {
  show: boolean
  title: string
  message: string
  confirmLabel?: string
  cancelLabel?: string
  onConfirm: () => void
  onCancel: () => void
  loading?: boolean
}

export default function ConfirmModal({
  show,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
  loading = false,
}: ConfirmModalProps) {
  return (
    <Modal
      show={show}
      onClose={onCancel}
      size="md"
      position="center"
      dismissible
      theme={hrisModalTheme}
      className="hris-modal"
    >
      <ModalHeader>{title}</ModalHeader>
      <ModalBody>
        <p className="text-sm leading-relaxed text-gray-600">{message}</p>
      </ModalBody>
      <ModalFooter className="justify-end gap-2">
        <AppButton variant="secondary" onClick={onCancel} disabled={loading}>
          {cancelLabel}
        </AppButton>
        <AppButton variant="danger" onClick={onConfirm} disabled={loading}>
          {loading ? 'Processing...' : confirmLabel}
        </AppButton>
      </ModalFooter>
    </Modal>
  )
}
