import { Button } from 'flowbite-react'
import type { ComponentProps, ElementType, ReactNode } from 'react'

export type AppButtonVariant =
  | 'primary'
  | 'secondary'
  | 'danger'
  | 'icon'
  | 'icon-danger'

export type AppButtonSize = 'xs' | 'sm' | 'md' | 'lg'

type FlowbiteButtonProps = ComponentProps<typeof Button>

export interface AppButtonProps
  extends Omit<FlowbiteButtonProps, 'color' | 'size'> {
  variant?: AppButtonVariant
  size?: AppButtonSize
  iconOnly?: boolean
  children?: ReactNode
}

const variantColor: Record<
  Exclude<AppButtonVariant, 'icon' | 'icon-danger'>,
  FlowbiteButtonProps['color']
> = {
  primary: 'blue',
  secondary: 'light',
  danger: 'red',
}

const iconVariantClass: Record<'icon' | 'icon-danger', string> = {
  icon: [
    '!inline-flex !h-9 !w-9 !min-w-0 !shrink-0 !items-center !justify-center',
    '!rounded-lg !border-0 !bg-transparent !p-0 !shadow-none',
    '!text-gray-500 hover:!bg-gray-100 hover:!text-gray-700',
    'focus:!ring-2 focus:!ring-gray-200',
  ].join(' '),
  'icon-danger': [
    '!inline-flex !h-9 !w-9 !min-w-0 !shrink-0 !items-center !justify-center',
    '!rounded-lg !border-0 !bg-transparent !p-0 !shadow-none',
    '!text-red-600 hover:!bg-red-50 hover:!text-red-700',
    'focus:!ring-2 focus:!ring-red-200',
  ].join(' '),
}

export default function AppButton({
  variant = 'primary',
  size = 'md',
  iconOnly = false,
  className = '',
  children,
  ...props
}: AppButtonProps) {
  const isIconVariant = variant === 'icon' || variant === 'icon-danger'

  if (isIconVariant || iconOnly) {
    const iconClass =
      variant === 'icon-danger' ? iconVariantClass['icon-danger'] : iconVariantClass.icon

    return (
      <Button
        size="xs"
        color="light"
        className={`hris-btn ${iconClass} ${className}`.trim()}
        {...props}
      >
        {children}
      </Button>
    )
  }

  const color = variantColor[variant as keyof typeof variantColor]

  return (
    <Button
      color={color}
      size={size}
      className={`hris-btn ${className}`.trim()}
      {...props}
    >
      {children}
    </Button>
  )
}

export function IconActionButton<T extends ElementType = 'button'>({
  variant = 'icon',
  ...props
}: AppButtonProps & { as?: T }) {
  return <AppButton variant={variant} iconOnly {...props} />
}
