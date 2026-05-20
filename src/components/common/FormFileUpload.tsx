import { Label } from 'flowbite-react'
import { useId, useRef, type ChangeEvent } from 'react'
import { HiUser } from 'react-icons/hi'
import { FORM_COPY } from '../../constants/formCopy'
import AppButton from './AppButton'
import FormFieldError from './FormFieldError'

interface FormFileUploadProps {
  id: string
  label: string
  onChange: (file: File | null) => void
  accept?: string
  error?: string
  previewUrl?: string
  helperText?: string
  loading?: boolean
}

export default function FormFileUpload({
  id,
  label,
  onChange,
  accept = 'image/*',
  error,
  previewUrl,
  helperText,
  loading = false,
}: FormFileUploadProps) {
  const copy = FORM_COPY.profilePhoto
  const inputRef = useRef<HTMLInputElement>(null)
  const fileNameId = useId()
  const hasPreview = Boolean(previewUrl)
  const helper = helperText ?? copy.helper

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.files?.[0] ?? null)
    event.target.value = ''
  }

  const handleRemove = () => {
    onChange(null)
    if (inputRef.current) {
      inputRef.current.value = ''
    }
  }

  return (
    <div className="hris-field min-w-0">
      <Label htmlFor={id}>{label}</Label>
      <div className="form-file-row">
        <div className="form-file-avatar" aria-hidden={!hasPreview}>
          {hasPreview ? (
            <img
              src={previewUrl}
              alt={copy.previewAlt}
              className="form-photo-preview"
            />
          ) : (
            <div className="form-photo-placeholder">
              <HiUser className="form-photo-placeholder-icon" />
            </div>
          )}
        </div>
        <div className="form-file-controls">
          <input
            ref={inputRef}
            id={id}
            type="file"
            accept={accept}
            className="sr-only"
            disabled={loading}
            onChange={handleFileChange}
            aria-describedby={fileNameId}
          />
          <div className="form-file-actions">
            <AppButton
              type="button"
              variant="secondary"
              size="sm"
              disabled={loading}
              onClick={() => inputRef.current?.click()}
            >
              Choose file
            </AppButton>
            {hasPreview && (
              <AppButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleRemove}
                disabled={loading}
              >
                {copy.removeButton}
              </AppButton>
            )}
          </div>
          <p id={fileNameId} className="form-file-meta">
            <span className="form-file-status">
              {hasPreview ? 'Photo selected' : 'No file chosen'}
            </span>
            <span className="form-file-meta-sep" aria-hidden>
              ·
            </span>
            <span className="form-file-helper">{helper}</span>
          </p>
          <FormFieldError message={error} />
        </div>
      </div>
    </div>
  )
}
