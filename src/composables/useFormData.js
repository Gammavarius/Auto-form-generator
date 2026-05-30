import { reactive } from 'vue'

export function useFormData(schema) {
  const formData = reactive({})
  
  const initFormData = () => {
    schema.fields.forEach(field => {
      if (formData[field.model] === undefined) {
        formData[field.model] = field.type === 'checkbox' ? false : ''
      }
    })
  }
  
  const resetForm = () => {
    schema.fields.forEach(field => {
      formData[field.model] = field.type === 'checkbox' ? false : ''
    })
  }
  
  initFormData()
  
  return { formData, resetForm }
}