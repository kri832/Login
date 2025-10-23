const container = document.getElementById('container');
const loginBtn = document.getElementById('login');
const registerBtn = document.getElementById('register');

// Show sign-up form (add 'active' class)
registerBtn.addEventListener('click', () => {
    container.classList.add('active');
});

// Show sign-in form (remove 'active' class)
loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
});

