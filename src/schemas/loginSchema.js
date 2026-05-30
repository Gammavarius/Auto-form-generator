export const loginSchema = {
  fields: [
    { 
      type: "email", 
      label: "Email", 
      model: "email", 
      required: true,
      placeholder: "user@example.com"
    },
    { 
      type: "password", 
      label: "Пароль", 
      model: "password", 
      required: true, 
      minLength: 6 
    },
    { 
      type: "checkbox", 
      label: "Запомнить меня", 
      model: "remember", 
      required: false 
    }
  ]
}