import { Button, TextInput } from 'flowbite-react'
import { HiX } from 'react-icons/hi'
import { LIST_COPY } from '../../constants/listCopy'

interface SearchInputProps {
  id: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  disabled?: boolean
}

export default function SearchInput({
  id,
  value,
  onChange,
  placeholder = LIST_COPY.searchPlaceholder,
  disabled = false,
}: SearchInputProps) {
  const showClear = value.length > 0

  return (
    <div
      className={`hris-search-input-wrap${showClear ? ' hris-search-input-wrap--clear' : ''}`}
    >
      <div className="hris-input">
        <TextInput
          id={id}
          type="text"
          role="searchbox"
          sizing="md"
          color="gray"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete="off"
        />
      </div>
      {showClear && (
        <Button
          type="button"
          color="light"
          size="xs"
          className="hris-search-clear-btn"
          onClick={() => onChange('')}
          disabled={disabled}
          aria-label={LIST_COPY.clearSearchAria}
        >
          <HiX className="h-4 w-4" aria-hidden />
        </Button>
      )}
    </div>
  )
}
