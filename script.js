const botaoMensagem = document.querySelector('.btn-mensagem');
const formularioContato = document.querySelector('.formulario__contacts');
const inputNome = document.querySelector('.input-nome');
const feedback = document.querySelector('.feedback');

botaoMensagem.addEventListener('click', () => {
    formularioContato.classList.toggle('oculto');
    if (formularioContato.classList.contains('oculto')) {
        botaoMensagem.textContent = 'Enviar Mensagem';
    } else {
        botaoMensagem.textContent = 'Cancelar envio';
    }
});

formularioContato.addEventListener('submit', (event) => {
    event.preventDefault();
    const nome = inputNome.value;
    feedback.innerHTML = `  
    <div class="feedback-sucesso">
      <span>Mensagem enviada com sucesso, ${nome}!</span>
      <button class="fechar-feedback">
        ×
      </button>
    </div>
    `;

    const botaoFechar = document.querySelector('.fechar-feedback');

    botaoFechar.addEventListener('click', () => {
        feedback.innerHTML = '';
    });

    formularioContato.reset();
});