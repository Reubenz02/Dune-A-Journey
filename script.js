const enterBtn = document.getElementById('enter-btn');
const introScreen = document.getElementById('intro-screen');
const app = document.getElementById('app');
const tabs = document.querySelectorAll('.tab');
const pages = document.querySelectorAll('.page');

enterBtn.addEventListener('click', () => {
    introScreen.classList.add('fade-out');
    app.classList.remove('hidden')
})

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        pages.forEach(p => p.classList.add('hidden'));
        document.getElementById(tab.dataset.tab).classList.remove('hidden');
    })
})

