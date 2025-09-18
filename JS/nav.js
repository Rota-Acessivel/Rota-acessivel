document.addEventListener('DOMContentLoaded', () => {
    // Seleciona o botão do hambúrguer e a lista de navegação
    const hamburger = document.querySelector('.hamburger');
    const navList = document.getElementById('nav_list');

    // Adiciona um "ouvinte de evento" para o clique no botão
    hamburger.addEventListener('click', () => {
        // Alterna a classe 'active' na lista de navegação
        // Isso faz com que o menu apareça e desapareça com um clique
        navList.classList.toggle('active');

        // Opcional: Alterna a classe 'active' no próprio botão para animá-lo (ex: para um 'x')
        hamburger.classList.toggle('active');
    });
});