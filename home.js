const currentUser = JSON.parse(localStorage.getItem('currentUser'));
if (currentUser) {
  document.getElementById('welcomeMessage').textContent = `Welcome ${currentUser.username}!`;
} else {
  window.location.href = 'login.html';
}

document.querySelector('a').addEventListener('click', function(e) {
  e.preventDefault();
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
});
