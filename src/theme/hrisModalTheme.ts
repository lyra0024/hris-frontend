import type { ModalProps } from 'flowbite-react'

/** Fixed width for all HRIS dialogs (feedback, confirm, etc.). */
export const HRIS_MODAL_WIDTH = '28rem'

/** Centers modal dialogs; use with className="hris-modal" and size="md". */
export const hrisModalTheme: ModalProps['theme'] = {
  root: {
    base: 'fixed inset-0 z-50 overflow-y-auto overflow-x-hidden',
    show: {
      on: 'grid place-items-center bg-gray-900/50 p-4',
      off: 'hidden',
    },
    sizes: {
      md: 'w-full max-w-none',
    },
  },
  content: {
    base: 'relative h-auto w-full max-h-[calc(100dvh-2rem)] p-0 focus:outline-none',
    inner:
      'relative flex min-h-[11rem] max-h-[inherit] w-full flex-col rounded-lg bg-white shadow-xl',
  },
}
