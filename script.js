var registerContainer = document.getElementById('register-container')
var loginContainer = document.getElementById('login-container')
var homeContainer = document.getElementById('home-container')
var showLoginLink = document.getElementById('show-login')
var showRegisterLink = document.getElementById('show-register')
var registerForm = document.getElementById('register-form')
var loginForm = document.getElementById('login-form')
var logoutBtn = document.getElementById('logout-btn')
var welcomeMessage = document.getElementById('welcome-message')


let users = [];
if (localStorage.getItem('users')) {
  users = JSON.parse(localStorage.getItem('users'));
}

showLoginLink.addEventListener('click', function () {
  registerContainer.classList.add('hidden')
  loginContainer.classList.remove('hidden')
})

showRegisterLink.addEventListener('click', function () {
  loginContainer.classList.add('hidden')
  registerContainer.classList.remove('hidden')
})

registerForm.addEventListener('submit', function (e) {
  e.preventDefault();

  var formValues = {
    name: document.getElementById('register-name').value,
    email: document.getElementById('register-email').value,
    password: document.getElementById('register-password').value,
    password2: document.getElementById('register-password2').value
  };
  
  resetErrors('register');

  let isValid = true;
  if (formValues.name.length < 3) {
    showError('register-name-error', 'Name must be at least 3 characters');
    isValid = false;
  }

  if (!isValidEmail(formValues.email)) {
    showError('register-email-error', 'Please enter a valid email');
    isValid = false;
  }

  if (isEmailRegistered(formValues.email)) {
    showError('register-email-error', 'This email is already registered');
    isValid = false;
  }

  if (formValues.password.length < 6) {
    showError('register-password-error', 'Password must be at least 6 characters');
    isValid = false;
  }

  if (formValues.password !== formValues.password2) {
    showError('register-password2-error', 'Passwords do not match');
    isValid = false;
  }

  if (isValid) {
    users.push(formValues);
    localStorage.setItem('users', JSON.stringify(users));
    registerForm.reset();
    registerContainer.classList.add('hidden');
    loginContainer.classList.remove('hidden');
  }
})


loginForm.addEventListener('submit', function (e) {
  e.preventDefault()

  var email = document.getElementById('login-email').value
  var password = document.getElementById('login-password').value
  resetErrors('login')

  let isValid = true
  if (!isValidEmail(email)) {
    showError('login-email-error', 'Please enter a valid email')
    isValid = false
  }
  if (password.length < 1) {
    showError('login-password-error', 'Please enter your password')
    isValid = false
  }

  if (isValid) {
    var user = users.find(
      user => user.email === email && user.password === password
    )

    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user))
      showHomePage(user)
    } else {
      showError('login-password-error', 'Invalid email or password')
    }
  }
})


logoutBtn.addEventListener('click', function () {
  localStorage.removeItem('currentUser')
  homeContainer.classList.add('hidden')
  loginContainer.classList.remove('hidden')
  loginForm.reset()
})


function checkLoginStatus () {
  var currentUser = JSON.parse(localStorage.getItem('currentUser'))
  if (currentUser) {
    showHomePage(currentUser)
  } else {
    registerContainer.classList.remove('hidden')
  }
}

function showHomePage (user) {
  welcomeMessage.textContent = `Hello, ${user.name}!`
  loginContainer.classList.add('hidden')
  registerContainer.classList.add('hidden')
  homeContainer.classList.remove('hidden')
}

function isEmailRegistered (email) {
  return users.some(user => user.email === email)
}

function isValidEmail (email) {
  var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

function showError (elementId, message) {
  var errorElement = document.getElementById(elementId)
  errorElement.textContent = message
  errorElement.style.display = 'block'
}

function resetErrors (formType) {
  var errorElements = document.querySelectorAll(
    `#${formType}-container .error-message`
  )
  errorElements.forEach(element => {
    element.textContent = ''
    element.style.display = 'none'
  })
}

checkLoginStatus()
