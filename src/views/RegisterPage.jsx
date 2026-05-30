import { defineComponent, ref, computed } from 'vue'
import FormGenerator from '@/components/FormGenerator'
import { registerSchema } from '@/schemas/registerSchema'

export default defineComponent({
  name: 'RegisterPage',
  
  setup() {
    const formData = ref({})
    const isLoading = ref(false)
    const submitSuccess = ref(false)
    
    const handleSubmit = async (data) => {
      isLoading.value = true
      submitSuccess.value = false

      try {
        await new Promise(resolve => setTimeout(resolve, 1500))
        console.log('Registration data:', data)

        if (data.password !== data.confirmPassword) {
          alert('Пароли не совпадают!')
          return
        }
        
        submitSuccess.value = true
        alert('Регистрация успешно завершена!')
        
        setTimeout(() => {
          submitSuccess.value = false
        }, 3000)
      } catch (error) {
        console.error('Registration error:', error)
        alert('Ошибка при регистрации. Попробуйте позже.')
      } finally {
        isLoading.value = false
      }
    }
    
    const isFormValid = computed(() => {
      return formData.value.username && 
             formData.value.email && 
             formData.value.password &&
             formData.value.agreement
    })
    
    return () => (
      <div style={{ 
        maxWidth: '600px', 
        margin: '0 auto', 
        padding: '20px',
        minHeight: '100vh'
      }}>
        <div style={{ 
          background: 'white', 
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h1 style={{ 
            textAlign: 'center', 
            marginBottom: '24px',
            color: '#2c3e50'
          }}>
            📝 Регистрация
          </h1>
          
          {submitSuccess.value && (
            <div style={{
              background: '#d4edda',
              color: '#155724',
              padding: '12px',
              borderRadius: '4px',
              marginBottom: '20px',
              textAlign: 'center'
            }}>
              Регистрация успешно завершена!
            </div>
          )}
          
          <FormGenerator 
            schema={registerSchema}
            v-model={formData.value}
            onSubmit={handleSubmit}
          />
          
          {isLoading.value && (
            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              ⏳ Отправка данных...
            </div>
          )}
        </div>
      </div>
    )
  }
})