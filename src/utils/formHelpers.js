export const createEmptyFormData = (schema) => {
  if (!schema || !schema.fields) return {}
  
  const formData = {}
  schema.fields.forEach(field => {
    formData[field.model] = field.type === 'checkbox' ? false : ''
  })
  return formData
}

export const cloneFormData = (data) => {
  return JSON.parse(JSON.stringify(data))
}

export const isFormChanged = (originalData, currentData) => {
  return JSON.stringify(originalData) !== JSON.stringify(currentData)
}

export const getChangedFields = (originalData, currentData) => {
  const changed = {}
  Object.keys(currentData).forEach(key => {
    if (originalData[key] !== currentData[key]) {
      changed[key] = currentData[key]
    }
  })
  return changed
}

export const cleanFormData = (data) => {
  const cleaned = {}
  Object.keys(data).forEach(key => {
    if (data[key] !== '' && data[key] !== null && data[key] !== undefined) {
      cleaned[key] = data[key]
    }
  })
  return cleaned
}

export const castFormData = (data, schema) => {
  const casted = { ...data }
  schema.fields.forEach(field => {
    if (casted[field.model] !== undefined) {
      if (field.type === 'number') {
        casted[field.model] = Number(casted[field.model])
      } else if (field.type === 'checkbox') {
        casted[field.model] = Boolean(casted[field.model])
      }
    }
  })
  return casted
}