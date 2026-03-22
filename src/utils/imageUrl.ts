import { API_BASE_URL } from 'res/urls'

const normalizedBaseUrl = (API_BASE_URL || '').replace(/\/+$/, '')
const API_HOST = normalizedBaseUrl.replace(/\/api(?:\/v\d+)?$/i, '')

export const getImageUrl = (imagePath?: string | null) => {
  if (!imagePath) {
    return ''
  }

  if (imagePath.startsWith('http')) {
    return imagePath
  }

  if (!API_HOST) {
    return imagePath
  }

  const normalizedPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`
  return `${API_HOST}${normalizedPath}`
}
