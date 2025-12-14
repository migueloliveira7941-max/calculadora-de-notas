// ===== GERENCIAMENTO DE TEMA =====
document.addEventListener('DOMContentLoaded', function() {
    // Elementos DOM
    const themeBtn = document.getElementById('themeBtn');
    const body = document.body;
    
    // Verificar tema salvo ou preferência do sistema
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Aplicar tema inicial
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        enableDarkMode();
    } else {
        enableLightMode();
    }
    
    // Alternar tema ao clicar no botão
    themeBtn.addEventListener('click', toggleTheme);
    
    // Função para alternar tema
    function toggleTheme() {
        if (body.classList.contains('dark-mode')) {
            enableLightMode();
        } else {
            enableDarkMode();
        }
    }
    
    // Ativar modo escuro
    function enableDarkMode() {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        themeBtn.innerHTML = '<i class="fas fa-sun"></i> Modo Claro';
        localStorage.setItem('theme', 'dark');
    }
    
    // Ativar modo claro
    function enableLightMode() {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        themeBtn.innerHTML = '<i class="fas fa-moon"></i> Modo Escuro';
        localStorage.setItem('theme', 'light');
    }
    
    // ===== VALIDAÇÃO DOS INPUTS EM TEMPO REAL =====
    const inputs = document.querySelectorAll('input[type="number"]');
    
    inputs.forEach(input => {
        // Validação em tempo real
        input.addEventListener('input', function() {
            let value = parseFloat(this.value);
            
            // Se estiver vazio, não faz nada
            if (this.value === '' || isNaN(value)) return;
            
            // Limitar entre 0 e 10
            if (value < 0) {
                this.value = 0;
                showMessage('A nota não pode ser menor que 0', 'warning');
            } else if (value > 10) {
                this.value = 10;
                showMessage('A nota não pode ser maior que 10', 'warning');
            }
            
            // Garantir apenas uma casa decimal
            const parts = this.value.split('.');
            if (parts[1] && parts[1].length > 1) {
                this.value = parseFloat(this.value).toFixed(1);
            }
        });
        
        // Validação ao perder o foco
        input.addEventListener('blur', function() {
            if (this.value !== '') {
                let value = parseFloat(this.value);
                if (isNaN(value) || value < 0 || value > 10) {
                    this.style.borderColor = '#e74c3c';
                    showMessage('Digite um número entre 0 e 10', 'error');
                } else {
                    this.style.borderColor = '';
                    // Formatar para uma casa decimal
                    this.value = value.toFixed(1);
                }
            }
        });
    });
    
    // ===== VALIDAÇÃO DO FORMULÁRIO =====
    const form = document.getElementById('calcForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            let isValid = true;
            let emptyFields = [];
            
            inputs.forEach((input, index) => {
                const value = input.value.trim();
                
                if (value === '') {
                    isValid = false;
                    emptyFields.push(index + 1);
                    input.style.borderColor = '#e74c3c';
                    input.style.animation = 'shake 0.5s';
                } else {
                    const numValue = parseFloat(value);
                    if (isNaN(numValue) || numValue < 0 || numValue > 10) {
                        isValid = false;
                        input.style.borderColor = '#e74c3c';
                        showMessage(`Nota ${index + 1} deve estar entre 0 e 10`, 'error');
                    } else {
                        input.style.borderColor = '';
                    }
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                if (emptyFields.length > 0) {
                    showMessage(`Preencha as notas: ${emptyFields.join(', ')}° bimestre`, 'error');
                }
                
                // Remover animação após 0.5s
                setTimeout(() => {
                    inputs.forEach(input => {
                        input.style.animation = '';
                    });
                }, 500);
            }
        });
    }
    
    // ===== FUNÇÃO PARA MOSTRAR MENSAGENS =====
    function showMessage(message, type = 'info') {
        // Remover mensagem anterior se existir
        const existingMsg = document.querySelector('.alert-message');
        if (existingMsg) {
            existingMsg.remove();
        }
        
        // Criar elemento de mensagem
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert-message alert-${type}`;
        alertDiv.innerHTML = `
            <span>${message}</span>
            <button class="alert-close">×</button>
        `;
        
        // Adicionar ao formulário
        const formContainer = document.querySelector('.form-container');
        formContainer.insertBefore(alertDiv, formContainer.firstChild);
        
        // Fechar ao clicar no X
        const closeBtn = alertDiv.querySelector('.alert-close');
        closeBtn.addEventListener('click', () => {
            alertDiv.remove();
        });
        
        // Remover automaticamente após 5 segundos
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.remove();
            }
        }, 5000);
    }
});

// ===== ESTILOS PARA MENSAGENS DE ALERTA =====
const alertStyles = document.createElement('style');
alertStyles.textContent = `
    .alert-message {
        padding: 12px 20px;
        margin-bottom: 20px;
        border-radius: 8px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        animation: slideIn 0.3s ease;
    }
    
    .alert-info {
        background-color: #e3f2fd;
        color: #1565c0;
        border-left: 4px solid #2196f3;
    }
    
    .alert-warning {
        background-color: #fff3e0;
        color: #ef6c00;
        border-left: 4px solid #ff9800;
    }
    
    .alert-error {
        background-color: #ffebee;
        color: #c62828;
        border-left: 4px solid #f44336;
    }
    
    .alert-success {
        background-color: #e8f5e9;
        color: #2e7d32;
        border-left: 4px solid #4caf50;
    }
    
    .alert-close {
        background: none;
        border: none;
        font-size: 20px;
        cursor: pointer;
        color: inherit;
        padding: 0 5px;
    }
    
    .dark-mode .alert-info {
        background-color: #0d47a1;
        color: #bbdefb;
    }
    
    .dark-mode .alert-warning {
        background-color: #e65100;
        color: #ffe0b2;
    }
    
    .dark-mode .alert-error {
        background-color: #b71c1c;
        color: #ffcdd2;
    }
    
    .dark-mode .alert-success {
        background-color: #1b5e20;
        color: #c8e6c9;
    }
    
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;

document.head.appendChild(alertStyles);