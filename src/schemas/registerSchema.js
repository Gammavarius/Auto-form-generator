export const registerSchema = {
  fields: [
    { 
      type: "text", 
      label: "Имя пользователя", 
      model: "username", 
      required: true,
      minLength: 3,
      maxLength: 20,
      placeholder: "Введите имя пользователя"
    },
    { 
      type: "email", 
      label: "Email", 
      model: "email", 
      required: true,
      placeholder: "example@mail.com"
    },
    { 
      type: "password", 
      label: "Пароль", 
      model: "password", 
      required: true, 
      minLength: 8,
      placeholder: "Минимум 8 символов"
    },
    { 
      type: "password", 
      label: "Подтверждение пароля", 
      model: "confirmPassword", 
      required: true,
      placeholder: "Повторите пароль"
    },
    { 
      type: "select", 
      label: "Страна", 
      model: "country", 
      options: ["Россия", "США", "Великобритания", "Германия", "Франция"],
      required: true 
    },
    { 
      type: "text", 
      label: "Возраст", 
      model: "age", 
      type: "number",
      placeholder: "18+"
    },
    { 
      type: "checkbox", 
      label: "Я принимаю условия пользовательского соглашения", 
      model: "agreement", 
      required: true 
    },
    { 
      type: "checkbox", 
      label: "Подписаться на новости", 
      model: "newsletter", 
      required: false 
    }
  ]
}