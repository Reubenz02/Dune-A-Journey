const enterBtn = document.getElementById('enter-btn');
const introScreen = document.getElementById('intro-screen');
const app = document.getElementById('app');

enterBtn.addEventListener('click', () => {
    introScreen.classList.add('fade-out');
    app.classList.remove('hidden')
})

