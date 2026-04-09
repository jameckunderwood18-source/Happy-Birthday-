function createBalloons() {
  const types = ["", "great", "ultra", "master"]; // "" = classic Poké Ball
  const balloonCount = 12;
  const spacing = window.innerWidth / balloonCount;

  for (let i = 0; i < balloonCount; i++) {
    let b = document.createElement("div");
    b.className = "balloon";

    // Random type
    let type = types[Math.floor(Math.random() * types.length)];
    if (type) b.classList.add(type);

    // Even spacing with slight random offset
    let offset = (Math.random() * spacing * 0.5) - (spacing * 0.25);
    b.style.left = (i * spacing + offset) + "px";

    // Random size
    let size = 50 + Math.random() * 30;
    b.style.width = size + "px";
    b.style.height = size + "px";

    // Random animation speed & delay
    let duration = 5 + Math.random() * 4;
    let delay = Math.random() * 2;
    b.style.animationDuration = duration + "s";
    b.style.animationDelay = delay + "s";

    document.body.appendChild(b);
  }
}
// Create speech bubble
let bubble = document.createElement("div");
bubble.className = "speech-bubble";
bubble.innerText = `${pikachu[i].alt} says Happy Birthday!`;
bubble.style.left = (img.offsetLeft + 20) + "px";
bubble.style.top = (img.offsetTop - 20) + "px";
document.body.appendChild(bubble);
setTimeout(() => bubble.remove(), 2000);





