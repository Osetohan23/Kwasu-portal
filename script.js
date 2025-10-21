document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const matric = document.getElementById('matric').value.trim();
  const password = document.getElementById('password').value.trim();

  if (matric === '' || password === '') {
    alert('Please enter both matric number and password.');
  } else {
    sessionStorage.setItem('loggedInUser', matric);

    alert('Login successful!');
    window.location.href = 'dashboard.html';
  }
});