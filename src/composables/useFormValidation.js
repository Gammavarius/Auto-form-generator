import { ref, computed } from 'vue'
import { validateField, validateForm } from '@/components/FormGenerator/validators'

export function useFormValidation(schema, formData) {
  const errors = ref({})
  const touched = ref({})
  
  const initTouched = () => {
    if (!schema || !schema.fields) return
    
    schema.fields.forEach(field => {
      if (touched.value[field.model] === undefined) {
        touched.value[field.model] = false
      }
    })
  }

  const validateSingleField = (field) => {
    const fieldErrors = validateField(field, formData[field.model])
    errors.value[field.model] = fieldErrors
    return fieldErrors.length === 0
  }
  
  const validateAllFields = () => {
    if (!schema || !schema.fields) return true
    
    let isValid = true
    schema.fields.forEach(field => {
      touched.value[field.model] = true
      if (!validateSingleField(field)) {
        isValid = false
      }
    })
    return isValid
  }
  
  const markAsTouched = (fieldModel) => {
    touched.value[fieldModel] = true
  }
  
  const resetValidation = () => {
    errors.value = {}
    if (schema && schema.fields) {
      schema.fields.forEach(field => {
        touched.value[field.model] = false
      })
    }
  }
  
  const hasErrors = computed(() => {
    return Object.values(errors.value).some(err => err && err.length > 0)
  })
  
  const getFieldErrors = (fieldModel) => {
    return errors.value[fieldModel] || []
  }
  
  const isFieldTouched = (fieldModel) => {
    return touched.value[fieldModel] || false
  }
  
  initTouched()
  
  return {
    errors,
    touched,
    validateSingleField,
    validateAllFields,
    markAsTouched,
    resetValidation,
    hasErrors,
    getFieldErrors,
    isFieldTouched
  }
}