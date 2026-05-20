export function resolveProfilePhotoSrc(
  photo: string | null | undefined,
): string | undefined {
  if (!photo) return undefined

  if (photo.startsWith('data:') || photo.startsWith('http')) {
    return photo
  }

  if (photo.startsWith('/storage/')) {
    return photo
  }

  if (photo.startsWith('storage/')) {
    return `/${photo}`
  }

  return `/storage/${photo.replace(/^\//, '')}`
}
