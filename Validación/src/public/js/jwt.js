
const form=document.getElementById('form')
const inputEmail= document.getElementById('email')
const inputPassword=document.getElementById('password')



//Por cookie

form.onsubmit=(e)=>{
  e.preventDefault();

  const emailValue=inputEmail.value.trim()  
  
 // Validación de email con expresión regular
  const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!regexEmail.test(emailValue)) {
    alert('Por favor, ingresá un correo electrónico válido.');
    return; 
  }

  // Validación opcional: evitar enviar formulario vacío
  if (!emailValue || !passwordValue) {
    alert('Completa ambos campos.');
    return;
  }

 fetch('http://localhost:8080/api/users/login', {
    method: 'POST',
    body: JSON.stringify({
      email: inputEmail.value,
      password: inputPassword.value
    }),
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'include' 
  })
    .then(res => res.json()) 
    .then(data => {
      if (data.msg === "LOGIN Ok") {
        window.location.href = '/api/views/profile-github?message=Bienvenido';
      } else {
        alert(data.msg || 'Error en login');
      }
    })
    .catch(err => console.error('Error al hacer login:', err));
};

 