const socket = io('ws://localhost:3000');


function sendMessage(e) {
    e.preventDefault()
    const input = document.querySelector('input')
    if (input.value) {
        socket.emit('message',input.value)
        input.value=""
    }
    input.focus()
}

document.querySelector('form').addEventListener('submit',sendMessage)


// Quando a página carrega ou redimensiona
window.addEventListener('DOMContentLoaded', adjustMessageContainerWidth);
window.addEventListener('resize', adjustMessageContainerWidth);


// Função para ajustar a largura da message-container
function adjustMessageContainerWidth() {
    // Pegando a largura do input de texto
    const inputWidth = document.querySelector('input').offsetWidth;

    // Definindo a largura da message-container
    const messageContainer = document.querySelector('.message-container');
    messageContainer.style.width = inputWidth + 'px';
}

// Recebe a lista de usuários online e atualiza a visualização
socket.on("onlineUsers", (users) => {
    const userList = document.querySelector('.user-list');
    userList.innerHTML = ""; // Limpa a lista antes de atualizá-la

    users.forEach(user => {
        const userItem = document.createElement('li');
        userItem.textContent = user.substring(0, 5); // Mostra apenas os primeiros 5 caracteres do ID
        userList.appendChild(userItem);
    });
});

// Listen for messages
socket.on("message", (data) => {
    const messageContainer = document.querySelector('.message-container');
    const messageDiv = document.createElement('div');
    messageDiv.textContent = data;

    // Verifica se a mensagem é de entrada ou saída do usuário
    if (data.includes('joined')) {
        messageDiv.classList.add('joined'); // Adiciona a classe 'joined' para mensagens de entrada do usuário
    } else if (data.includes('left')) {
        messageDiv.classList.add('left'); // Adiciona a classe 'left' para mensagens de saída do usuário
    } else if (data.startsWith(socket.id.substring(0, 5))) {
        messageDiv.classList.add('sent'); // Adiciona a classe 'sent' para mensagens enviadas pelo usuário atual
    } else {
        messageDiv.classList.add('received'); // Adiciona a classe 'received' para mensagens recebidas de outros usuários
    }

    messageContainer.appendChild(messageDiv);

    // Rola o contêiner para a última mensagem
    messageContainer.scrollTop = messageContainer.scrollHeight;

    // Ajusta a largura e altura da message-container
    adjustMessageContainerWidth();
});