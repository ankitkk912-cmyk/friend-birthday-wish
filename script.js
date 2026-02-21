const btn = document.getElementById('magicBtn');
const music = document.getElementById('bdayMusic');

btn.addEventListener('click', () => {
    music.play();
    btn.innerText = "Party Time! 🎉";
    alert("Enjoy your Special Day!");
});

function createBalloon() {
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    balloon.style.left = Math.random() * 100 + 'vw';
    balloon.style.backgroundColor = ⁠ hsl(${Math.random() * 360}, 70%, 60%) ⁠;
    balloon.style.animationDuration = (Math.random() * 4 + 4) + 's';
    document.body.appendChild(balloon);
    
    setTimeout(() => { balloon.remove(); }, 8000);
}

setInterval(createBalloon, 600);