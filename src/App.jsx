import { defineComponent, ref, computed } from 'vue'
import FormGenerator from './components/FormGenerator'
import './styles/main.css'

export default defineComponent({
  name: 'App',
  
  setup() {
    const schema = ref({
      fields: [
        { type: "text", label: "Имя", model: "name", required: true, minLength: 2, placeholder: "Иван" },
        { type: "email", label: "Email", model: "email", required: true, placeholder: "ivan@example.com" },
        { type: "password", label: "Пароль", model: "password", required: true, minLength: 6, placeholder: "••••••" },
        { type: "select", label: "Роль", model: "role", options: ["Администратор", "Редактор", "Пользователь"], required: true },
        { type: "checkbox", label: "Согласен с условиями", model: "terms", required: true }
      ]
    })
    
    const formData = ref({})
    const showPreview = ref(false)
    const notification = ref('')
    
    const filledFields = computed(() => {
      const result = []
      
      schema.value.fields.forEach(field => {
        const value = formData.value[field.model]
        if (value !== undefined && value !== '' && value !== false) {
          let displayValue = value
          if (field.type === 'checkbox') displayValue = value ? '✅ Да' : '❌ Нет'
          if (field.type === 'password') displayValue = '••••••'
          result.push({ label: field.label, value: displayValue })
        }
      })
      
      return result
    })
    
    const handleSubmit = (data) => {
      console.log('Отправка формы:', data)
      
      notification.value = 'Форма успешно отправлена!'
      
      const emptyForm = {}
      schema.value.fields.forEach(field => {
        emptyForm[field.model] = field.type === 'checkbox' ? false : ''
      })
      formData.value = emptyForm
      
      showPreview.value = false
      
      setTimeout(() => {
        notification.value = ''
      }, 3000)
    }
    
    return () => (
      <div class="app-wrapper">
        <div class="app-container">
          <div class="app-header">
            <h1>Форма обратной связи</h1>
            <p>Пожалуйста, заполните все поля</p>
          </div>
          
          <FormGenerator 
            schema={schema.value}
            v-model={formData.value}
            onSubmit={handleSubmit}
          />
          
          {notification.value && (
            <div class="notification">
              ✓ {notification.value}
            </div>
          )}
          
          {filledFields.value.length > 0 && (
            <div class="preview-section">
              <button 
                onClick={() => showPreview.value = !showPreview.value}
                class="preview-toggle"
              >
                {showPreview.value ? '📖 Скрыть данные' : '👁️ Посмотреть заполненные данные'}
              </button>
              
              {showPreview.value && (
                <div class="preview-card">
                  <h3>Что вы заполнили:</h3>
                  {filledFields.value.map((item, idx) => (
                    <div key={idx} class="preview-item">
                      <span class="preview-label">{item.label}:</span>
                      <span class="preview-value">{item.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    )
  }
})