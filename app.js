document.getElementById('loginForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  // Simulando uma validação simples de login
  if (username === 'usuario' && password === 'senha123') {
    alert("Login bem-sucedido!");
    window.location.href = "/dashboard"; // Redireciona para o painel de controle
  } else {
    alert("Usuário ou senha incorretos.");
  }
});
