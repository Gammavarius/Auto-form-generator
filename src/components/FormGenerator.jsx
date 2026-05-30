import { defineComponent, reactive, watch } from 'vue'

const validateField = (field, value) => {
  const errors = []
  
  if (field.required) {
    if (field.type === 'checkbox') {
      if (!value) {
        errors.push('Для успешной отправки формы требуется согласие с условиями')
      }
    } else {
      if (!value || (typeof value === 'string' && !value.trim())) {
        errors.push(`${field.label} — обязательно поле`)
      }
    }
  }
  
  if (field.minLength && value && value.length < field.minLength) {
    errors.push(`${field.label} должен быть минимум ${field.minLength} символов`)
  }
  
  if (field.type === 'email' && value && !value.includes('@')) {
    errors.push('Введите корректный email')
  }
  
  return errors
}

export default defineComponent({
  name: 'FormGenerator',
  
  props: {
    schema: {
      type: Object,
      required: true
    },
    modelValue: {
      type: Object,
      default: () => ({})
    }
  },
  
  emits: ['update:modelValue', 'submit'],
  
  setup(props, { emit }) {
    const form = reactive({})
    const errors = reactive({})
    const touched = reactive({})
    
    const initForm = () => {
      props.schema.fields.forEach(field => {
        if (form[field.model] === undefined) {
          form[field.model] = field.type === 'checkbox' ? false : ''
        }
      })
    }
    
    const runValidation = (field, value) => {
      const fieldErrors = validateField(field, value)
      errors[field.model] = fieldErrors
      return fieldErrors.length === 0
    }
    
    const handleChange = (field, value) => {
      form[field.model] = value
      touched[field.model] = true
      runValidation(field, value)
      
      emit('update:modelValue', { ...form })
    }
    
    const renderTextField = (field) => {
      const hasError = errors[field.model]?.length && touched[field.model]
      const inputType = field.type === 'password' ? 'password' : 'text'
      
      return (
        <div class="form-field">
          <label class="form-label">
            {field.label}
            {field.required && <span class="required-mark">*</span>}
          </label>
          <input
            type={inputType}
            value={form[field.model]}
            onInput={(e) => handleChange(field, e.target.value)}
            onBlur={() => runValidation(field, form[field.model])}
            placeholder={field.placeholder || ''}
            class={`form-input ${hasError ? 'is-invalid' : ''}`}
          />
          {touched[field.model] && errors[field.model]?.map((err, idx) => (
            <div key={idx} class="error-message">{err}</div>
          ))}
        </div>
      )
    }
    
    const renderSelectField = (field) => {
      const hasError = errors[field.model]?.length && touched[field.model]
      
      return (
        <div class="form-field">
          <label class="form-label">
            {field.label}
            {field.required && <span class="required-mark">*</span>}
          </label>
          <select
            value={form[field.model]}
            onChange={(e) => handleChange(field, e.target.value)}
            onBlur={() => runValidation(field, form[field.model])}
            class={`form-select ${hasError ? 'is-invalid' : ''}`}
          >
            <option value="" disabled>— выберите вариант —</option>
            {field.options.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          {touched[field.model] && errors[field.model]?.map((err, idx) => (
            <div key={idx} class="error-message">{err}</div>
          ))}
        </div>
      )
    }
    
    const renderCheckboxField = (field) => {
      const hasError = errors[field.model]?.length && touched[field.model]
      
      return (
        <div class="form-field form-field-checkbox">
          <label class="checkbox-wrapper">
            <input
              type="checkbox"
              checked={form[field.model]}
              onChange={(e) => handleChange(field, e.target.checked)}
              class={`checkbox-input ${hasError ? 'is-invalid-checkbox' : ''}`}
            />
            <span class="checkbox-text">
              {field.label}
              {field.required && <span class="required-mark">*</span>}
            </span>
          </label>
          {touched[field.model] && errors[field.model]?.map((err, idx) => (
            <div key={idx} class="error-message">{err}</div>
          ))}
        </div>
      )
    }
    
    const handleSubmit = (e) => {
      e.preventDefault()
      
      props.schema.fields.forEach(field => {
        touched[field.model] = true
        runValidation(field, form[field.model])
      })
      
      const isValid = props.schema.fields.every(field => 
        validateField(field, form[field.model]).length === 0
      )
      
      if (isValid) {
        emit('submit', { ...form })
      } else {
        const firstError = document.querySelector('.error-message')
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
      }
    }
    
    const handleReset = () => {
      props.schema.fields.forEach(field => {
        form[field.model] = field.type === 'checkbox' ? false : ''
        touched[field.model] = false
      })
    }
    
    watch(() => props.modelValue, (newValue) => {
      if (newValue) {
        Object.keys(newValue).forEach(key => {
          if (form[key] !== undefined) {
            form[key] = newValue[key]
          }
        })
      }
    }, { immediate: true, deep: true })
    
    watch(() => props.schema, () => {
      Object.keys(form).forEach(key => delete form[key])
      Object.keys(errors).forEach(key => delete errors[key])
      Object.keys(touched).forEach(key => delete touched[key])
      initForm()
    }, { immediate: true })
    
    initForm()
    
    return () => (
      <form onSubmit={handleSubmit} class="dynamic-form">
        {props.schema.fields.map(field => {
          if (field.type === 'select') return renderSelectField(field)
          if (field.type === 'checkbox') return renderCheckboxField(field)
          return renderTextField(field)
        })}
        
        <div class="form-buttons">
          <button type="submit" class="btn-submit">Отправить</button>
          <button type="button" onClick={handleReset} class="btn-reset">Очистить</button>
        </div>
      </form>
    )
  }
})