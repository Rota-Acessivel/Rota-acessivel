function togglePassword(inputId, iconId) {
  const senhaInput = document.getElementById(inputId);
  const icon = document.getElementById(iconId);

  if (senhaInput.type === "password") {
    senhaInput.type = "text";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  } else {
    senhaInput.type = "password";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  }
}

document.getElementById('login-form').addEventListener('submit', function(e) {
  const primeiroNome = document.getElementById('first-name');
  const sobrenome = document.getElementById('last-name');
  const email = document.getElementById('email');
  const telefone = document.getElementById('phone');
  const senha = document.getElementById('senha');
  const confirmarSenha = document.getElementById('confirmar-senha');
  const termos = document.getElementById('caixa');

  if (!primeiroNome.value.trim()) {
    e.preventDefault();
    alert('Por favor, insira seu primeiro nome.');
    primeiroNome.focus();
    return;
  }

  if (!sobrenome.value.trim()) {
    e.preventDefault();
    alert('Por favor, insira seu sobrenome.');
    sobrenome.focus();
    return;
  }

  if (!email.value.trim()) {
    e.preventDefault();
    alert('Por favor, insira um e-mail válido.');
    email.focus();
    return;
  }

  if (!telefone.value.trim()) {
    e.preventDefault();
    alert('Por favor, insira seu número de telefone.');
    telefone.focus();
    return;
  }

  if (!senha.value.trim()) {
    e.preventDefault();
    alert('Por favor, insira uma senha.');
    senha.focus();
    return;
  }

  if (!confirmarSenha.value.trim()) {
    e.preventDefault();
    alert('Por favor, confirme sua senha.');
    confirmarSenha.focus();
    return;
  }

  if (senha.value !== confirmarSenha.value) {
    e.preventDefault();
    alert('As senhas não coincidem.');
    confirmarSenha.focus();
    return;
  }

  if (!termos.checked) {
    e.preventDefault();
    alert('Você precisa concordar com os Termos e Políticas de Privacidade.');
    termos.focus();
    return;
  }
});
