
// mostrarou ocultar senha
function togglePassword(inputId) {
    var input = document.getElementById(inputId);
    var button = event.target.closest('.toggle-password');
    var icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// validar senha em tempo real
function validarSenha() {
    var senha = document.getElementById('passwordSignup').value;
    var btnCadastrar = document.getElementById('btnCadastrar');
    
    // verificar cada requisito
    var temMinimo = senha.length >= 8;
    var temMaiuscula = /[A-Z]/.test(senha);
    var temNumero = /[0-9]/.test(senha);
    var temEspecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(senha);
    
    // atualizar visual dos requisitos
    atualizarRequisito('req-minimo', temMinimo);
    atualizarRequisito('req-maiuscula', temMaiuscula);
    atualizarRequisito('req-numero', temNumero);
    atualizarRequisito('req-especial', temEspecial);
    
    // habilitar botão se tudo ok
    if (temMinimo && temMaiuscula && temNumero && temEspecial) {
        btnCadastrar.disabled = false;
        btnCadastrar.style.opacity = '1';
        btnCadastrar.style.cursor = 'pointer';
    } else {
        btnCadastrar.disabled = true;
        btnCadastrar.style.opacity = '0.5';
        btnCadastrar.style.cursor = 'not-allowed';
    }
}

// atualizar o X)
function atualizarRequisito(id, atendido) {
    var elemento = document.getElementById(id);
    
    if (!elemento) return; 
    
    var icon = elemento.querySelector('i');
    
    if (atendido) {
        elemento.classList.add('atendido');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-check');
    } else {
        elemento.classList.remove('atendido');
        icon.classList.remove('fa-check');
        icon.classList.add('fa-times');
    }
}


// validar login
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    var email = document.getElementById('loginEmail').value;
    var senha = document.getElementById('passwordLogin').value;
    
    if (!email || !senha) {
        alert('Por favor, preencha todos os campos!');
        return;
    }
    
    if (!email.includes('@')) {
        alert('E-mail inválido!');
        return;
    }
    
    // aqui iria chamar o backend
    console.log('Login:', { email, senha });
    alert('Login realizado com sucesso! (Sem backend)');
});

// validar cadastro
document.getElementById('signupForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    var nome = document.getElementById('signupName').value;
    var email = document.getElementById('signupEmail').value;
    var usuario = document.getElementById('signupUsername').value;
    var senha = document.getElementById('passwordSignup').value;
    var tipoUsuario = document.querySelector('input[name="tipoUsuario"]:checked').value;
    
    // validações básicas
    if (!nome || !email || !usuario || !senha) {
        alert('Por favor, preencha todos os campos!');
        return;
    }
    
    if (!email.includes('@')) {
        alert('E-mail inválido!');
        return;
    }
    
    if (usuario.length < 3) {
        alert('Nome de usuário deve ter pelo menos 3 caracteres!');
        return;
    }
    
    // validar senha
    var temMinimo = senha.length >= 8;
    var temMaiuscula = /[A-Z]/.test(senha);
    var temNumero = /[0-9]/.test(senha);
    var temEspecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(senha);
    
    if (!(temMinimo && temMaiuscula && temNumero && temEspecial)) {
        alert('Senha não atende aos requisitos!');
        return;
    }
    
    // chamar o backend
    console.log('Cadastro:', { 
        nome, 
        email, 
        usuario: usuario + '@fitmatch',
        tipoUsuario,
        senha 
    });
    
    alert(`Cadastro realizado com sucesso!\nTipo: ${tipoUsuario === 'personal' ? 'Personal Trainer' : 'Aluno'}\nUsuário: @${usuario}`);
});