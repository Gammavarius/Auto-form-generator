export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const isValidPhone = (phone) => {
  const phoneRegex = /^\+?[0-9]{10,15}$/
  return phoneRegex.test(phone)
}

export const isValidUrl = (url) => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export const isStrongPassword = (password) => {
  const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
  return strongRegex.test(password)
}

export const validateByType = (value, type, fieldConfig = {}) => {
  switch (type) {
    case 'email':
      return isValidEmail(value)
    case 'phone':
      return isValidPhone(value)
    case 'url':
      return isValidUrl(value)
    case 'password':
      if (fieldConfig.strong) {
        return isStrongPassword(value)
      }
      return value && value.length >= (fieldConfig.minLength || 0)
    default:
      return true
  }
}

export const formatErrorMessage = (field, errors) => {
  if (!errors || errors.length === 0) return null
  return {
    field: field.model,
    label: field.label,
    errors: errors
  }
}