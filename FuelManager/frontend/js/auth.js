// Função verificarAutenticacao()
function verificarAutenticacao() {
    const usuarioLogado = localStorage.getItem('usuarioLogado');
    
    if (!usuarioLogado) {
        // Se não existir, redirecionar para login
        window.location.href = 'index.html';
        return null;
    }
    
    // Se existir, retornar usuário
    return JSON.parse(usuarioLogado);
}

// Função sair()
function sair() {
    if (confirm('Deseja realmente sair?')) {
        // Remover localStorage
        localStorage.removeItem('usuarioLogado');
        
        // Redirecionar para login
        window.location.href = 'index.html';
    }
}

// Função obterAbastecimentos()
function obterAbastecimentos() {
    const usuario = JSON.parse(localStorage.getItem('usuarioLogado'));
    
    if (!usuario) {
        return [];
    }
    
    const chave = `abastecimentos_user_${usuario.id}`;
    const abastecimentos = localStorage.getItem(chave);
    
    return abastecimentos ? JSON.parse(abastecimentos) : [];
}

// Função salvarAbastecimentos(array)
function salvarAbastecimentos(array) {
    const usuario = JSON.parse(localStorage.getItem('usuarioLogado'));
    
    if (!usuario) {
        return;
    }
    
    const chave = `abastecimentos_user_${usuario.id}`;
    localStorage.setItem(chave, JSON.stringify(array));
}
