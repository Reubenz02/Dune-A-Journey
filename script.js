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

const events= [
    {
        part: 'part1',
        label: 'PART ONE// ARRIVAL',
        title: 'THE BEGINNING',
        desc: 'House Atreides moves to Arrakis , the Harkonnen betrayal destroys their house, and Paul And Jessica escape into the desert to join the fremen', 
    },

    {
        part: 'part2',
        label: 'PART TWO//ASCENSION',
        title: 'THE JOURNEY',
        desc: 'Paul learns the Fremen way , rides a sandworm, drinks the Water of Life to unlock his visions, and defeat the Harkonnens and became the Emperor by claiming the throne',
    },

    {
        part: 'part3',
        label: 'PART THREE//MESSIAH',
        title: 'THE CONCLUSION',
        desc: 'Twelve years into a galaxy-wide Holy War fought in the Emperors name, he faces a secret conspiracy from Spacing Guild and House Corrino ',
    }
]

const timeline = document.getElementById('timeline');
const filters = document.querySelectorAll('.filter');

function renderTimeline(part) {
    const filtered = events.filter(item => item.part === part);
    timeline.innerHTML = filtered
        .map(
            item => `
                <article class="event-card">
                    <span>${item.label}</span>
                    <h4>${item.title}</h4>
                    <p>${item.desc}</p>
                </article>
            `
        )
        .join('');
}

filters.forEach(btn => {
    btn.addEventListener('click', () => {
        filters.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderTimeline(btn.dataset.part);
    });
});

renderTimeline('part1');



    

