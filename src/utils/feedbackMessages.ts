export type FormFeedbackContext = 'create' | 'edit'

export function validationFeedback(
  apiErrors: Record<string, string[]>,
  context: FormFeedbackContext,
): { title: string; message: string } {
  const fields = Object.keys(apiErrors)

  if (fields.length === 1 && fields[0] === 'email') {
    return {
      title: 'Email Already in Use',
      message:
        'This email address is already linked to another employee record. Please use a different work email address.',
    }
  }

  if (context === 'create') {
    return {
      title: 'Unable to Complete Registration',
      message:
        'Some required information is missing or invalid. Please review the highlighted fields below and try again.',
    }
  }

  return {
    title: 'Unable to Save Changes',
    message:
      'Some information could not be saved. Please review the highlighted fields below and try again.',
  }
}
