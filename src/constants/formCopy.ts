export const FORM_COPY = {
  employment: {
    designationPlaceholder: 'Select a designation',
    designationPlaceholderNoDepartment: 'Select a department first',
  },
  profilePhoto: {
    label: 'Profile Photo',
    chooseButton: 'Choose image',
    changeButton: 'Change image',
    removeButton: 'Remove',
    helper: 'JPG, PNG or GIF. Max 2MB.',
    processing: 'Processing image...',
    previewAlt: 'Profile photo preview',
  },
  photoErrors: {
    maxSize: 'Image must be 2MB or smaller',
    invalidType: 'Please choose a valid image file',
    readFailed: 'Could not read the image file',
  },
} as const

export const PROFILE_PHOTO_MAX_BYTES = 2 * 1024 * 1024
